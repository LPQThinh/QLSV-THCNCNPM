
const { pool } = require('../config/database');

const getAll = async (filters = {}) => {
    let sql = `
        SELECT c.*, f.faculty_name
        FROM classes c
        LEFT JOIN faculties f ON c.faculty_id = f.id
        WHERE 1 = 1
    `;
    const params = [];

    if (filters.search) {
        sql += ' AND (c.class_code LIKE ? OR c.class_name LIKE ?)';
        params.push(`%${filters.search}%`, `%${filters.search}%`);
    }

    if (filters.faculty_id) {
        sql += ' AND c.faculty_id = ?';
        params.push(filters.faculty_id);
    }

    sql += ' ORDER BY c.id DESC';

    const [rows] = await pool.execute(sql, params);
    return rows;
};

const getById = async (id) => {
    const [rows] = await pool.execute(
        `SELECT c.*, f.faculty_name
         FROM classes c
         LEFT JOIN faculties f ON c.faculty_id = f.id
         WHERE c.id = ?`,
        [id]
    );
    return rows[0] || null;
};

const create = async (data) => {
    const [result] = await pool.execute(
        `INSERT INTO classes
         (class_code, class_name, faculty_id, academic_year, description, status)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
            data.class_code,
            data.class_name,
            data.faculty_id,
            data.academic_year || null,
            data.description || null,
            data.status || 'ACTIVE'
        ]
    );
    return result.insertId;
};

const update = async (id, data) => {
    const [result] = await pool.execute(
        `UPDATE classes
         SET class_code = ?, class_name = ?, faculty_id = ?,
             academic_year = ?, description = ?, status = ?
         WHERE id = ?`,
        [
            data.class_code,
            data.class_name,
            data.faculty_id,
            data.academic_year || null,
            data.description || null,
            data.status || 'ACTIVE',
            id
        ]
    );
    return result.affectedRows > 0;
};

const remove = async (id) => {
    const [result] = await pool.execute(
        'DELETE FROM classes WHERE id = ?',
        [id]
    );
    return result.affectedRows > 0;
};

module.exports = { getAll, getById, create, update, remove };
