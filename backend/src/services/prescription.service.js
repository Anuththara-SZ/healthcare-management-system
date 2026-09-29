const { query, withTransaction } = require('../config/db');
const { httpError } = require('../utils/helpers');

const HEAD = `SELECT rx.id, rx.patient_id, rx.doctor_id, rx.status, rx.created_at, pu.name AS patient_name, du.name AS doctor_name
  FROM prescriptions rx
  JOIN patients p ON p.id = rx.patient_id JOIN users pu ON pu.id = p.user_id
  JOIN doctors d ON d.id = rx.doctor_id JOIN users du ON du.id = d.user_id`;

const create = (doctorId, { patient_id, items }) =>
  withTransaction(async (q) => {
    const rx = await q('INSERT INTO prescriptions (patient_id, doctor_id) VALUES (?,?)', [patient_id, doctorId]);
    for (const it of items) {
      await q('INSERT INTO prescription_items (prescription_id, medicine_id, dosage, duration, quantity) VALUES (?,?,?,?,?)',
        [rx.insertId, it.medicine_id, it.dosage, it.duration || null, it.quantity || 1]);
    }
    return { id: rx.insertId, status: 'pending' };
  });

const list = async ({ role, profileId }) => {
  let rows;
  if (role === 'patient') rows = await query(`${HEAD} WHERE rx.patient_id = ? ORDER BY rx.id DESC`, [profileId]);
  else if (role === 'doctor') rows = await query(`${HEAD} WHERE rx.doctor_id = ? ORDER BY rx.id DESC`, [profileId]);
  else rows = await query(`${HEAD} ORDER BY rx.id DESC`);
  if (!rows.length) return rows;
  const items = await query(`SELECT i.prescription_id, i.medicine_id, m.name AS medicine, i.dosage, i.duration, i.quantity
    FROM prescription_items i JOIN medicines m ON m.id = i.medicine_id WHERE i.prescription_id IN (?)`, [rows.map((r) => r.id)]);
  return rows.map((r) => ({ ...r, items: items.filter((i) => i.prescription_id === r.id) }));
};

// Dispensing checks stock, decreases it and marks the prescription as dispensed - all in one transaction.
const dispense = (id) =>
  withTransaction(async (q) => {
    const rx = (await q('SELECT status FROM prescriptions WHERE id = ? FOR UPDATE', [id]))[0];
    if (!rx) throw httpError(404, 'Prescription not found');
    if (rx.status === 'dispensed') throw httpError(409, 'Prescription was already dispensed');
    const items = await q('SELECT medicine_id, quantity FROM prescription_items WHERE prescription_id = ?', [id]);
    for (const it of items) {
      const r = await q('UPDATE medicines SET stock_qty = stock_qty - ? WHERE id = ? AND stock_qty >= ?', [it.quantity, it.medicine_id, it.quantity]);
      if (!r.affectedRows) throw httpError(409, 'Not enough stock to dispense this prescription');
    }
    await q("UPDATE prescriptions SET status = 'dispensed' WHERE id = ?", [id]);
    return { id: Number(id), status: 'dispensed' };
  });

module.exports = { create, list, dispense };
