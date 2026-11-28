
const { pool } = require('../config/database');

const getAll = async () => {
    const [rows] = await pool.execute(
        `SELECT f.*,
                (SELECT COUNT(*) FROM classes c WHERE c.faculty_id = f.id) AS total_classes,
                (SELECT COUNT(*) FROM teachers t WHERE t.faculty_id = f.id) AS total_teachers
         FROM faculties f
         ORDER BY f.id DESC`
    );
    return rows;
};

const getById = async (id) => {
    const [rows] = await pool.execute(
        'SELECT * FROM faculties WHERE id = ?',
        [id]
    );
    return rows[0] || null;
};

const create = async (data) => {
    const [result] = await pool.execute(
        `INSERT INTO faculties (faculty_code, faculty_name, description)
         VALUES (?, ?, ?)`,
        [
            data.faculty_code,
            data.faculty_name,
            data.description || null
        ]
    );
    return result.insertId;
};

const update = async (id, data) => {
    const [result] = await pool.execute(
        `UPDATE faculties
         SET faculty_code = ?, faculty_name = ?, description = ?
         WHERE id = ?`,
        [
            data.faculty_code,
            data.faculty_name,
            data.description || null,
            id
        ]
    );
    return result.affectedRows > 0;
};

const remove = async (id) => {
    const [result] = await pool.execute(
        'DELETE FROM faculties WHERE id = ?',
        [id]
    );
    return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };
