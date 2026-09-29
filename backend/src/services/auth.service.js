const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { query, withTransaction } = require('../config/db');
const { jwt: jwtConfig } = require('../config/env');
const { httpError } = require('../utils/helpers');

const USER_SQL = `SELECT u.id, u.name, u.email, u.password_hash, u.status, r.name AS role,
    COALESCE(p.id, d.id, n.id) AS profile_id
  FROM users u JOIN roles r ON r.id = u.role_id
  LEFT JOIN patients p ON p.user_id = u.id
  LEFT JOIN doctors d ON d.user_id = u.id
  LEFT JOIN nurses n ON n.user_id = u.id`;

const publicUser = (u) => ({ id: u.id, name: u.name, email: u.email, role: u.role, profileId: u.profile_id });

const register = async ({ name, email, password, dob, gender, phone, address, blood_group }) => {
  const exists = await query('SELECT id FROM users WHERE email = ?', [email]);
  if (exists.length) throw httpError(409, 'Email is already registered');
  const hash = await bcrypt.hash(password, 10);
  const id = await withTransaction(async (q) => {
    const u = await q("INSERT INTO users (role_id, name, email, password_hash) VALUES ((SELECT id FROM roles WHERE name='patient'),?,?,?)", [name, email, hash]);
    await q('INSERT INTO patients (user_id, dob, gender, phone, address, blood_group) VALUES (?,?,?,?,?,?)',
      [u.insertId, dob || null, gender || null, phone || null, address || null, blood_group || null]);
    return u.insertId;
  });
  return { id, name, email, role: 'patient' };
};

const login = async (email, password) => {
  const rows = await query(`${USER_SQL} WHERE u.email = ?`, [email]);
  const u = rows[0];
  // same message for unknown email and wrong password (no user enumeration)
  if (!u || !(await bcrypt.compare(password, u.password_hash))) throw httpError(401, 'Invalid email or password');
  if (u.status !== 'active') throw httpError(403, 'This account is inactive');
  const token = jwt.sign({ id: u.id, role: u.role, profileId: u.profile_id }, jwtConfig.secret, { expiresIn: jwtConfig.expiresIn });
  return { token, user: publicUser(u) };
};

const me = async (id) => {
  const rows = await query(`${USER_SQL} WHERE u.id = ?`, [id]);
  if (!rows[0]) throw httpError(404, 'User not found');
  return publicUser(rows[0]);
};

module.exports = { register, login, me };
