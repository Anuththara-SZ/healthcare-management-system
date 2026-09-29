const { query } = require('../config/db');
const { httpError } = require('../utils/helpers');

const reports = async () => {
  const [usersByRole, apptByStatus, revenue, lowStock, recent] = await Promise.all([
    query('SELECT r.name AS role, COUNT(*) AS count FROM users u JOIN roles r ON r.id = u.role_id GROUP BY r.name'),
    query('SELECT status, COUNT(*) AS count FROM appointments GROUP BY status'),
    query("SELECT COALESCE(SUM(amount),0) AS total_revenue, COUNT(*) AS payments FROM payments"),
    query('SELECT id, name, stock_qty FROM medicines WHERE stock_qty < 20 ORDER BY stock_qty'),
    query('SELECT u.name, r.name AS role, u.created_at FROM users u JOIN roles r ON r.id = u.role_id ORDER BY u.id DESC LIMIT 5'),
  ]);
  return { usersByRole, appointmentsByStatus: apptByStatus, revenue: revenue[0], lowStock, recentUsers: recent };
};

const auditLogs = (limit = 200) =>
  query(`SELECT a.id, a.user_id, u.name AS user_name, a.action, a.table_name, a.record_id, a.ip, a.created_at
    FROM audit_logs a LEFT JOIN users u ON u.id = a.user_id ORDER BY a.id DESC LIMIT ?`, [Math.min(Number(limit) || 200, 1000)]);

const departments = () => query('SELECT id, name, description FROM departments ORDER BY name');
const createDepartment = async ({ name, description }) => {
  const r = await query('INSERT INTO departments (name, description) VALUES (?,?)', [name, description || null]);
  return { id: r.insertId };
};
const updateDepartment = async (id, { name, description }) => {
  const r = await query('UPDATE departments SET name = COALESCE(?, name), description = COALESCE(?, description) WHERE id = ?', [name ?? null, description ?? null, id]);
  if (!r.affectedRows) throw httpError(404, 'Department not found');
  return { id: Number(id) };
};
const deleteDepartment = async (id) => {
  const r = await query('DELETE FROM departments WHERE id = ?', [id]);
  if (!r.affectedRows) throw httpError(404, 'Department not found');
};

module.exports = { reports, auditLogs, departments, createDepartment, updateDepartment, deleteDepartment };
