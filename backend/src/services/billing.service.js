const { query, withTransaction } = require('../config/db');
const { httpError } = require('../utils/helpers');

const create = ({ patient_id, items }) =>
  withTransaction(async (q) => {
    const total = items.reduce((s, i) => s + Number(i.amount), 0);
    const b = await q('INSERT INTO bills (patient_id, total) VALUES (?,?)', [patient_id, total.toFixed(2)]);
    for (const i of items) await q('INSERT INTO bill_items (bill_id, description, amount) VALUES (?,?,?)', [b.insertId, i.description, i.amount]);
    return { id: b.insertId, total, status: 'unpaid' };
  });

const list = async ({ role, profileId }) => {
  const base = `SELECT b.id, b.patient_id, u.name AS patient_name, b.total, b.status, b.created_at
    FROM bills b JOIN patients p ON p.id = b.patient_id JOIN users u ON u.id = p.user_id`;
  const rows = role === 'patient'
    ? await query(`${base} WHERE b.patient_id = ? ORDER BY b.id DESC`, [profileId])
    : await query(`${base} ORDER BY b.id DESC`);
  if (!rows.length) return rows;
  const items = await query('SELECT bill_id, description, amount FROM bill_items WHERE bill_id IN (?)', [rows.map((r) => r.id)]);
  return rows.map((r) => ({ ...r, items: items.filter((i) => i.bill_id === r.id) }));
};

const pay = ({ role, profileId }, id, method = 'card') =>
  withTransaction(async (q) => {
    const bill = (await q('SELECT patient_id, total, status FROM bills WHERE id = ? FOR UPDATE', [id]))[0];
    if (!bill) throw httpError(404, 'Bill not found');
    if (role === 'patient' && bill.patient_id !== profileId) throw httpError(403, 'This bill belongs to another patient');
    if (bill.status === 'paid') throw httpError(409, 'Bill is already paid');
    await q('INSERT INTO payments (bill_id, amount, method) VALUES (?,?,?)', [id, bill.total, method]);
    await q("UPDATE bills SET status = 'paid' WHERE id = ?", [id]);
    return { id: Number(id), status: 'paid' };
  });

module.exports = { create, list, pay };
