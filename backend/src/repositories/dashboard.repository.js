
const { pool } = require('../config/database');

const getOverview = async () => {
    const queries = {
        students: `
            SELECT COUNT(*) AS total
            FROM students
        `,
        teachers: `
            SELECT COUNT(*) AS total
            FROM teachers
        `,
        classes: `
            SELECT COUNT(*) AS total
            FROM classes
        `,
        faculties: `
            SELECT COUNT(*) AS total
            FROM faculties
        `,
        subjects: `
            SELECT COUNT(*) AS total
            FROM subjects
        `,
        activeStudents: `
            SELECT COUNT(*) AS total
            FROM students
            WHERE status = 'ACTIVE'
        `,
        grades: `
            SELECT COUNT(*) AS total
            FROM grades
        `,
        assignments: `
            SELECT COUNT(*) AS total
            FROM teaching_assignments
        `,
        recentStudents: `
            SELECT
                s.id,
                s.student_code,
                u.full_name,
                c.class_name,
                s.status
            FROM students s
            LEFT JOIN users u ON s.user_id = u.id
            LEFT JOIN classes c ON s.class_id = c.id
            ORDER BY s.id DESC
            LIMIT 5
        `
    };

    const result = {};

    for (const [key, sql] of Object.entries(queries)) {
        const [rows] = await pool.query(sql);

        if (key === 'recentStudents') {
            result[key] = rows;
        } else {
            result[key] = Number(rows[0].total);
        }
    }

    return result;
};

module.exports = { getOverview };
