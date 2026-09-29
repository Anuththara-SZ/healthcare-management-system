const { query } = require('../config/db');

const recordVitals = async (nurseId, { patient_id, temperature, bp, pulse, weight }) => {
  const r = await query('INSERT INTO vitals (patient_id, nurse_id, temperature, bp, pulse, weight) VALUES (?,?,?,?,?,?)',
    [patient_id, nurseId, temperature || null, bp || null, pulse || null, weight || null]);
  return { id: r.insertId };
};

const listVitals = (patientId) =>
  query(`SELECT v.id, v.patient_id, v.temperature, v.bp, v.pulse, v.weight, v.recorded_at, u.name AS nurse_name
    FROM vitals v JOIN nurses n ON n.id = v.nurse_id JOIN users u ON u.id = n.user_id
    WHERE v.patient_id = ? ORDER BY v.recorded_at DESC LIMIT 50`, [patientId]);

module.exports = { recordVitals, listVitals };
