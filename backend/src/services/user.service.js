const bcrypt = require('bcryptjs');
const { query, withTransaction } = require('../config/db');
const { httpError } = require('../utils/helpers');

const list = () => query(`SELECT u.id, u.name, u.email, u.status, r.name AS role, u.created_at
  FROM users u JOIN roles r ON r.id = u.role_id ORDER BY u.id`);

const create = async ({ name, email, password, role, department_id, specialization, license_no, ward, phone, dob, gender }) => {
  const hash = await bcrypt.hash(password, 10);
  return withTransaction(async (q) => {
    const roleRow = (await q('SELECT id FROM roles WHERE name = ?', [role]))[0];
    if (!roleRow) throw httpError(400, 'Unknown role');
    const u = await q('INSERT INTO users (role_id, name, email, password_hash) VALUES (?,?,?,?)', [roleRow.id, name, email, hash]);
    if (role === 'doctor') await q('INSERT INTO doctors (user_id, department_id, specialization, license_no) VALUES (?,?,?,?)', [u.insertId, department_id || null, specialization || null, license_no || null]);
    if (role === 'nurse') await q('INSERT INTO nurses (user_id, department_id, ward) VALUES (?,?,?)', [u.insertId, department_id || null, ward || null]);
    if (role === 'patient') await q('INSERT INTO patients (user_id, dob, gender, phone) VALUES (?,?,?,?)', [u.insertId, dob || null, gender || null, phone || null]);
    return { id: u.insertId, name, email, role };
  });
};

const update = async (id, { name, status }) => {
  const r = await query('UPDATE users SET name = COALESCE(?, name), status = COALESCE(?, status) WHERE id = ?', [name ?? null, status ?? null, id]);
  if (!r.affectedRows) throw httpError(404, 'User not found');
  return { id: Number(id) };
};

const remove = async (id, currentUserId) => {
  if (Number(id) === currentUserId) throw httpError(400, 'You cannot delete your own account');
  const r = await query('DELETE FROM users WHERE id = ?', [id]);
  if (!r.affectedRows) throw httpError(404, 'User not found');
};

module.exports = { list, create, update, remove };
