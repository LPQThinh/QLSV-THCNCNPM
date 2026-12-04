
const { pool } = require('../config/database');

const findAll = async (keyword = '') => {
    const search = `%${keyword}%`;

    const [rows] = await pool.execute(
        `SELECT
            f.id,
            f.faculty_code,
            f.faculty_name,
            f.description,
            (SELECT COUNT(*) FROM classes c WHERE c.faculty_id = f.id) AS total_classes,
            (SELECT COUNT(*) FROM teachers t WHERE t.faculty_id = f.id) AS total_teachers
         FROM faculties f
         WHERE f.faculty_code LIKE ?
            OR f.faculty_name LIKE ?
         ORDER BY f.id DESC`,
        [search, search]
    );

    return rows;
};

const findById = async (id) => {
    const [rows] = await pool.execute(
        `SELECT id, faculty_code, faculty_name, description
         FROM faculties
         WHERE id = ?
         LIMIT 1`,
        [id]
    );

    return rows[0] || null;
};

const findByCode = async (code, excludeId = null) => {
    let sql = 'SELECT id FROM faculties WHERE faculty_code = ?';
    const params = [code];

    if (excludeId !== null) {
        sql += ' AND id <> ?';
        params.push(excludeId);
    }

    const [rows] = await pool.execute(sql, params);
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
    await pool.execute(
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
};

const hasRelations = async (id) => {
    const [rows] = await pool.execute(
        `SELECT
            (SELECT COUNT(*) FROM classes WHERE faculty_id = ?) AS total_classes,
            (SELECT COUNT(*) FROM teachers WHERE faculty_id = ?) AS total_teachers`,
        [id, id]
    );

    return Number(rows[0].total_classes) > 0 ||
           Number(rows[0].total_teachers) > 0;
};

const remove = async (id) => {
    await pool.execute('DELETE FROM faculties WHERE id = ?', [id]);
};

module.exports = {
    findAll,
    findById,
    findByCode,
    create,
    update,
    hasRelations,
    remove
};
