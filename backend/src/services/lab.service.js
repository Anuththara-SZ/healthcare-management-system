const { query, withTransaction } = require('../config/db');
const { httpError } = require('../utils/helpers');

const tests = () => query('SELECT id, name, price FROM lab_tests ORDER BY name');

const createRequest = async (doctorId, { patient_id, test_id }) => {
  const r = await query('INSERT INTO lab_requests (patient_id, doctor_id, test_id) VALUES (?,?,?)', [patient_id, doctorId, test_id]);
  return { id: r.insertId, status: 'requested' };
};

const SQL = `SELECT lr.id, lr.patient_id, lr.doctor_id, lr.status, lr.created_at, t.name AS test_name,
    pu.name AS patient_name, du.name AS doctor_name, res.result_text, res.file_path, res.uploaded_at
  FROM lab_requests lr JOIN lab_tests t ON t.id = lr.test_id
  JOIN patients p ON p.id = lr.patient_id JOIN users pu ON pu.id = p.user_id
  JOIN doctors d ON d.id = lr.doctor_id JOIN users du ON du.id = d.user_id
  LEFT JOIN lab_results res ON res.request_id = lr.id`;

const listRequests = ({ role, profileId }, status) => {
  const where = [], params = [];
  if (role === 'patient') { where.push('lr.patient_id = ?'); params.push(profileId); }
  if (role === 'doctor') { where.push('lr.doctor_id = ?'); params.push(profileId); }
  if (status) { where.push('lr.status = ?'); params.push(status); }
  return query(`${SQL} ${where.length ? `WHERE ${where.join(' AND ')}` : ''} ORDER BY lr.id DESC`, params);
};

const uploadResult = (userId, { request_id, result_text, file_path }) =>
  withTransaction(async (q) => {
    const req = (await q('SELECT status FROM lab_requests WHERE id = ? FOR UPDATE', [request_id]))[0];
    if (!req) throw httpError(404, 'Lab request not found');
    if (req.status === 'completed') throw httpError(409, 'A result was already uploaded for this request');
    await q('INSERT INTO lab_results (request_id, result_text, file_path, uploaded_by) VALUES (?,?,?,?)', [request_id, result_text, file_path || null, userId]);
    await q("UPDATE lab_requests SET status = 'completed' WHERE id = ?", [request_id]);
    return { request_id, status: 'completed' };
  });

module.exports = { tests, createRequest, listRequests, uploadResult };
