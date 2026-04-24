const db = require("../config/db");

const findByName = async (name) => {
  const [rows] = await db.execute("SELECT * FROM organizations WHERE name = ?", [name]);
  return rows[0] || null;
};

const create = async (name) => {
  const [result] = await db.execute("INSERT INTO organizations (name) VALUES (?)", [name]);
  return { id: result.insertId, name };
};

module.exports = { findByName, create };
