const { query } = require('../config/db');

const create = async (doctorId, { patient_id, diagnosis, notes }) => {
  const r = await query('INSERT INTO medical_records (patient_id, doctor_id, diagnosis, notes) VALUES (?,?,?,?)', [patient_id, doctorId, diagnosis, notes || null]);
  return { id: r.insertId };
};

const listByPatient = (patientId) =>
  query(`SELECT m.id, m.patient_id, m.diagnosis, m.notes, m.created_at, u.name AS doctor_name
    FROM medical_records m JOIN doctors d ON d.id = m.doctor_id JOIN users u ON u.id = d.user_id
    WHERE m.patient_id = ? ORDER BY m.created_at DESC`, [patientId]);

module.exports = { create, listByPatient };
