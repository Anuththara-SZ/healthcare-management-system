const { query } = require('../config/db');
const { httpError } = require('../utils/helpers');

const BASE = `SELECT d.id, u.name, u.email, d.specialization, d.license_no, d.department_id, dep.name AS department
  FROM doctors d JOIN users u ON u.id = d.user_id LEFT JOIN departments dep ON dep.id = d.department_id
  WHERE u.status = 'active'`;

const list = (departmentId) =>
  departmentId ? query(`${BASE} AND d.department_id = ? ORDER BY u.name`, [departmentId]) : query(`${BASE} ORDER BY u.name`);

const get = async (id) => {
  const rows = await query(`${BASE} AND d.id = ?`, [id]);
  if (!rows[0]) throw httpError(404, 'Doctor not found');
  return rows[0];
};

module.exports = { list, get };
