
const { pool } = require('../config/database');

const getAll = async () => {
    const [rows] = await pool.execute(
        'SELECT * FROM subjects ORDER BY id DESC'
    );
    return rows;
};

const getById = async (id) => {
    const [rows] = await pool.execute(
        'SELECT * FROM subjects WHERE id = ?',
        [id]
    );
    return rows[0] || null;
};

const create = async (data) => {
    const [result] = await pool.execute(
        `INSERT INTO subjects
         (subject_code, subject_name, credits, description, status)
         VALUES (?, ?, ?, ?, ?)`,
        [
            data.subject_code,
            data.subject_name,
            data.credits,
            data.description || null,
            data.status || 'ACTIVE'
        ]
    );
    return result.insertId;
};

const update = async (id, data) => {
    const [result] = await pool.execute(
        `UPDATE subjects
         SET subject_code = ?, subject_name = ?, credits = ?,
             description = ?, status = ?
         WHERE id = ?`,
        [
            data.subject_code,
            data.subject_name,
            data.credits,
            data.description || null,
            data.status || 'ACTIVE',
            id
        ]
    );
    return result.affectedRows > 0;
};

const remove = async (id) => {
    const [result] = await pool.execute(
        'DELETE FROM subjects WHERE id = ?',
        [id]
    );
    return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };
