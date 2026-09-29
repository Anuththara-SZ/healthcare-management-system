const { query } = require('../config/db');
const { httpError } = require('../utils/helpers');

const BASE = `SELECT a.id, a.patient_id, a.doctor_id, a.date, a.time, a.status, a.reason,
    pu.name AS patient_name, du.name AS doctor_name, dep.name AS department
  FROM appointments a
  JOIN patients p ON p.id = a.patient_id JOIN users pu ON pu.id = p.user_id
  JOIN doctors d ON d.id = a.doctor_id JOIN users du ON du.id = d.user_id
  LEFT JOIN departments dep ON dep.id = d.department_id`;

const create = async ({ patient_id, doctor_id, date, time, reason }) => {
  const clash = await query("SELECT id FROM appointments WHERE doctor_id = ? AND `date` = ? AND `time` = ? AND status <> 'cancelled'", [doctor_id, date, time]);
  if (clash.length) throw httpError(409, 'This doctor is already booked at that time');
  const r = await query('INSERT INTO appointments (patient_id, doctor_id, `date`, `time`, reason) VALUES (?,?,?,?,?)', [patient_id, doctor_id, date, time, reason || null]);
  return { id: r.insertId, status: 'pending' };
};

const list = ({ role, profileId }) => {
  if (role === 'patient') return query(`${BASE} WHERE a.patient_id = ? ORDER BY a.date DESC, a.time DESC`, [profileId]);
  if (role === 'doctor') return query(`${BASE} WHERE a.doctor_id = ? ORDER BY a.date DESC, a.time DESC`, [profileId]);
  return query(`${BASE} ORDER BY a.date DESC, a.time DESC`);
};

const updateStatus = async (id, status, { role, profileId }) => {
  const rows = await query('SELECT doctor_id FROM appointments WHERE id = ?', [id]);
  if (!rows[0]) throw httpError(404, 'Appointment not found');
  if (role === 'doctor' && rows[0].doctor_id !== profileId) throw httpError(403, 'This appointment belongs to another doctor');
  await query('UPDATE appointments SET status = ? WHERE id = ?', [status, id]);
  return { id: Number(id), status };
};

module.exports = { create, list, updateStatus };
