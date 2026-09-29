const { query } = require('../config/db');
const { httpError } = require('../utils/helpers');

const list = () => query('SELECT id, name, unit_price, stock_qty, expiry_date FROM medicines ORDER BY name');

const create = async ({ name, unit_price, stock_qty, expiry_date }) => {
  const r = await query('INSERT INTO medicines (name, unit_price, stock_qty, expiry_date) VALUES (?,?,?,?)', [name, unit_price, stock_qty, expiry_date || null]);
  return { id: r.insertId };
};

const update = async (id, { name, unit_price, stock_qty, expiry_date }) => {
  const r = await query('UPDATE medicines SET name = COALESCE(?, name), unit_price = COALESCE(?, unit_price), stock_qty = COALESCE(?, stock_qty), expiry_date = COALESCE(?, expiry_date) WHERE id = ?',
    [name ?? null, unit_price ?? null, stock_qty ?? null, expiry_date || null, id]);
  if (!r.affectedRows) throw httpError(404, 'Medicine not found');
  return { id: Number(id) };
};

module.exports = { list, create, update };
