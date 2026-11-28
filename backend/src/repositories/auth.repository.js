
const { pool } = require('../config/database');

const findByUsername = async (username) => {
    const [rows] = await pool.execute(
        `SELECT id, username, password_hash, full_name, email, phone, role, status
         FROM users
         WHERE username = ?
         LIMIT 1`,
        [username]
    );

    return rows[0];
};

const findById = async (id) => {
    const [rows] = await pool.execute(
        `SELECT id, username, full_name, email, phone, role, status
         FROM users
         WHERE id = ?
         LIMIT 1`,
        [id]
    );

    return rows[0];
};

module.exports = {
    findByUsername,
    findById
};
