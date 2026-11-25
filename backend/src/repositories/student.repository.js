
const { pool } = require('../config/database');

const findAll = async () => {
    const [rows] = await pool.execute(`
        SELECT
            s.id,
            s.student_code,
            s.user_id,
            u.full_name,
            u.email,
            u.phone,
            s.date_of_birth,
            s.gender,
            s.address,
            s.enrollment_date,
            s.status,
            s.class_id,
            c.class_code,
            c.class_name,
            c.academic_year,
            f.id AS faculty_id,
            f.faculty_code,
            f.faculty_name
        FROM students s
        LEFT JOIN users u ON s.user_id = u.id
        LEFT JOIN classes c ON s.class_id = c.id
        LEFT JOIN faculties f ON c.faculty_id = f.id
        ORDER BY s.id DESC
    `);

    return rows;
};

const findById = async (id) => {
    const [rows] = await pool.execute(`
        SELECT
            s.id,
            s.student_code,
            s.user_id,
            u.full_name,
            u.email,
            u.phone,
            s.date_of_birth,
            s.gender,
            s.address,
            s.enrollment_date,
            s.status,
            s.class_id,
            c.class_code,
            c.class_name,
            f.id AS faculty_id,
            f.faculty_name
        FROM students s
        LEFT JOIN users u ON s.user_id = u.id
        LEFT JOIN classes c ON s.class_id = c.id
        LEFT JOIN faculties f ON c.faculty_id = f.id
        WHERE s.id = ?
        LIMIT 1
    `, [id]);

    return rows[0];
};

module.exports = {
    findAll,
    findById
};
