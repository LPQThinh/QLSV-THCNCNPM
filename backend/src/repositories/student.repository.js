
const { pool } = require('../config/database');

const findAll = async (options = {}) => {
    const {
        keyword = '',
        facultyId = '',
        classId = '',
        page = 1,
        limit = 10
    } = options;

    let sql = `
        SELECT
            s.id, s.student_code, s.user_id,
            u.username, u.full_name, u.email, u.phone,
            s.date_of_birth, s.gender, s.address,
            s.enrollment_date, s.status, s.class_id,
            c.class_code, c.class_name, c.academic_year,
            f.id AS faculty_id, f.faculty_code, f.faculty_name
        FROM students s
        LEFT JOIN users u ON s.user_id = u.id
        LEFT JOIN classes c ON s.class_id = c.id
        LEFT JOIN faculties f ON c.faculty_id = f.id
        WHERE 1 = 1
    `;

    const params = [];

    if (keyword.trim()) {
        sql += ` AND (
            s.student_code LIKE ?
            OR u.full_name LIKE ?
            OR u.email LIKE ?
            OR u.username LIKE ?
        )`;
        const value = `%${keyword.trim()}%`;
        params.push(value, value, value, value);
    }

    if (facultyId) {
        sql += ' AND f.id = ?';
        params.push(facultyId);
    }

    if (classId) {
        sql += ' AND s.class_id = ?';
        params.push(classId);
    }

    const [countRows] = await pool.execute(
        `SELECT COUNT(*) AS total
         FROM students s
         LEFT JOIN users u ON s.user_id = u.id
         LEFT JOIN classes c ON s.class_id = c.id
         LEFT JOIN faculties f ON c.faculty_id = f.id
         WHERE 1 = 1
         ${keyword.trim() ? 'AND (s.student_code LIKE ? OR u.full_name LIKE ? OR u.email LIKE ? OR u.username LIKE ?)' : ''}
         ${facultyId ? 'AND f.id = ?' : ''}
         ${classId ? 'AND s.class_id = ?' : ''}`,
        params
    );

    const total = Number(countRows[0].total);
    const offset = (page - 1) * limit;

    sql += ' ORDER BY s.id DESC LIMIT ? OFFSET ?';

    const [rows] = await pool.execute(sql, [...params, limit, offset]);

    return {
        data: rows,
        pagination: {
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit)
        }
    };
};

const findById = async (id) => {
    const [rows] = await pool.execute(`
        SELECT
            s.id, s.student_code, s.user_id,
            u.username, u.full_name, u.email, u.phone,
            s.date_of_birth, s.gender, s.address,
            s.enrollment_date, s.status, s.class_id,
            c.class_code, c.class_name,
            f.id AS faculty_id, f.faculty_name
        FROM students s
        LEFT JOIN users u ON s.user_id = u.id
        LEFT JOIN classes c ON s.class_id = c.id
        LEFT JOIN faculties f ON c.faculty_id = f.id
        WHERE s.id = ?
        LIMIT 1
    `, [id]);

    return rows[0];
};

const findClasses = async () => {
    const [rows] = await pool.execute(`
        SELECT id, class_code, class_name, faculty_id
        FROM classes
        ORDER BY class_name
    `);
    return rows;
};

const findFaculties = async () => {
    const [rows] = await pool.execute(`
        SELECT id, faculty_code, faculty_name
        FROM faculties
        ORDER BY faculty_name
    `);
    return rows;
};

const create = async (data) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [userResult] = await connection.execute(`
            INSERT INTO users
                (username, password_hash, full_name, email, phone, role, status)
            VALUES (?, ?, ?, ?, ?, 'STUDENT', 'ACTIVE')
        `, [
            data.student_code.trim(),
            data.password_hash,
            data.full_name.trim(),
            data.email?.trim() || null,
            data.phone?.trim() || null
        ]);

        const [studentResult] = await connection.execute(`
            INSERT INTO students
                (student_code, user_id, class_id, date_of_birth,
                 gender, address, enrollment_date, status)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `, [
            data.student_code.trim(),
            userResult.insertId,
            data.class_id,
            data.date_of_birth || null,
            data.gender || 'OTHER',
            data.address || null,
            data.enrollment_date || null,
            data.status || 'ACTIVE'
        ]);

        await connection.commit();
        return studentResult.insertId;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

const update = async (id, data) => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        const [rows] = await connection.execute(
            'SELECT user_id FROM students WHERE id = ?',
            [id]
        );

        if (!rows.length) {
            throw new Error('Không tìm thấy sinh viên');
        }

        const userId = rows[0].user_id;

        if (userId) {
            await connection.execute(`
                UPDATE users
                SET full_name = ?, email = ?, phone = ?
                WHERE id = ?
            `, [
                data.full_name.trim(),
                data.email?.trim() || null,
                data.phone?.trim() || null,
                userId
            ]);
        }

        await connection.execute(`
            UPDATE students
            SET student_code = ?,
                class_id = ?,
                date_of_birth = ?,
                gender = ?,
                address = ?,
                enrollment_date = ?,
                status = ?
            WHERE id = ?
        `, [
            data.student_code.trim(),
            data.class_id,
            data.date_of_birth || null,
            data.gender || 'OTHER',
            data.address || null,
            data.enrollment_date || null,
            data.status || 'ACTIVE',
            id
        ]);

        await connection.commit();
        return 1;
    } catch (error) {
        await connection.rollback();
        throw error;
    } finally {
        connection.release();
    }
};

const remove = async (id) => {
    const [result] = await pool.execute(
        'DELETE FROM students WHERE id = ?',
        [id]
    );
    return result.affectedRows;
};

module.exports = {
    findAll,
    findById,
    findClasses,
    findFaculties,
    create,
    update,
    remove
};
