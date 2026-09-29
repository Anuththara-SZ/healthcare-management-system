const { query } = require('../config/db');
const { httpError, pick } = require('../utils/helpers');

const BASE = `SELECT p.id, u.name, u.email, p.dob, p.gender, p.phone, p.address, p.blood_group
  FROM patients p JOIN users u ON u.id = p.user_id`;

const list = (search) =>
  search
    ? query(`${BASE} WHERE u.name LIKE ? OR u.email LIKE ? ORDER BY u.name`, [`%${search}%`, `%${search}%`])
    : query(`${BASE} ORDER BY u.name`);

const get = async (id) => {
  const rows = await query(`${BASE} WHERE p.id = ?`, [id]);
  if (!rows[0]) throw httpError(404, 'Patient not found');
  return rows[0];
};

const update = async (id, body) => {
  const f = pick(body, ['dob', 'gender', 'phone', 'address', 'blood_group']);
  const keys = Object.keys(f);
  if (keys.length) await query(`UPDATE patients SET ${keys.map((k) => `${k} = ?`).join(', ')} WHERE id = ?`, [...keys.map((k) => f[k] || null), id]);
  if (body.name) await query('UPDATE users SET name = ? WHERE id = (SELECT user_id FROM patients WHERE id = ?)', [body.name, id]);
  return get(id);
};

module.exports = { list, get, update };
