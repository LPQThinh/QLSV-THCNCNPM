const { pool } = require('../config/database');

const buildAccessCondition = (user) => {
    if (!user || !user.id) {
        throw new Error('Không xác định được tài khoản đăng nhập');
    }

    if (user.role === 'ADMIN') {
        return {
            condition: '',
            params: []
        };
    }

    if (user.role === 'STUDENT') {
        return {
            condition: ' AND s.user_id = ?',
            params: [user.id]
        };
    }

    if (user.role === 'TEACHER') {
        return {
            condition: `
                AND (
                    g.teacher_id IN (
                        SELECT t.id
                        FROM teachers t
                        WHERE t.user_id = ?
                    )
                    OR EXISTS (
                        SELECT 1
                        FROM teaching_assignments ta
                        JOIN teachers t ON t.id = ta.teacher_id
                        WHERE ta.id = g.assignment_id
                          AND t.user_id = ?
                    )
                )
            `,
            params: [user.id, user.id]
        };
    }

    throw new Error('Vai trò tài khoản không hợp lệ');
};

const getAll = async (filters = {}, user) => {
    const access = buildAccessCondition(user);

    let sql = `
        SELECT
            g.*,
            s.student_code,
            u.full_name AS full_name,
            u.full_name AS student_name,
            sub.subject_code,
            sub.subject_name,
            t.teacher_code,
            tu.full_name AS teacher_name,
            sem.semester_name
        FROM grades g
        JOIN students s ON g.student_id = s.id
        LEFT JOIN users u ON s.user_id = u.id
        JOIN subjects sub ON g.subject_id = sub.id
        LEFT JOIN teachers t ON g.teacher_id = t.id
        LEFT JOIN users tu ON t.user_id = tu.id
        LEFT JOIN semesters sem ON g.semester_id = sem.id
        WHERE 1 = 1
        ${access.condition}
    `;

    const params = [...access.params];

    if (filters.student_id) {
        sql += ' AND g.student_id = ?';
        params.push(filters.student_id);
    }

    if (filters.subject_id) {
        sql += ' AND g.subject_id = ?';
        params.push(filters.subject_id);
    }

    if (filters.semester_id) {
        sql += ' AND g.semester_id = ?';
        params.push(filters.semester_id);
    }

    if (filters.search) {
        sql += `
            AND (
                s.student_code LIKE ?
                OR u.full_name LIKE ?
                OR sub.subject_name LIKE ?
            )
        `;

        const keyword = `%${filters.search}%`;
        params.push(keyword, keyword, keyword);
    }

    sql += ' ORDER BY g.id DESC';

    const [rows] = await pool.execute(sql, params);

    return rows;
};

const getById = async (id, user) => {
    const access = buildAccessCondition(user);

    const sql = `
        SELECT
            g.*,
            s.student_code,
            u.full_name AS full_name,
            u.full_name AS student_name,
            sub.subject_code,
            sub.subject_name,
            t.teacher_code,
            tu.full_name AS teacher_name,
            sem.semester_name
        FROM grades g
        JOIN students s ON g.student_id = s.id
        LEFT JOIN users u ON s.user_id = u.id
        JOIN subjects sub ON g.subject_id = sub.id
        LEFT JOIN teachers t ON g.teacher_id = t.id
        LEFT JOIN users tu ON t.user_id = tu.id
        LEFT JOIN semesters sem ON g.semester_id = sem.id
        WHERE g.id = ?
        ${access.condition}
    `;

    const [rows] = await pool.execute(
        sql,
        [id, ...access.params]
    );

    return rows[0] || null;
};

const create = async (data) => {
    const [result] = await pool.execute(
        `INSERT INTO grades
        (
            student_id,
            subject_id,
            teacher_id,
            semester_id,
            assignment_id,
            attendance_score,
            midterm_score,
            final_score,
            total_score,
            letter_grade,
            remarks
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
            data.student_id,
            data.subject_id,
            data.teacher_id || null,
            data.semester_id || null,
            data.assignment_id || null,
            data.attendance_score ?? null,
            data.midterm_score ?? null,
            data.final_score ?? null,
            data.total_score ?? null,
            data.letter_grade || null,
            data.remarks || null
        ]
    );

    return result.insertId;
};

const update = async (id, data) => {
    const [result] = await pool.execute(
        `UPDATE grades
         SET
            student_id = ?,
            subject_id = ?,
            teacher_id = ?,
            semester_id = ?,
            assignment_id = ?,
            attendance_score = ?,
            midterm_score = ?,
            final_score = ?,
            total_score = ?,
            letter_grade = ?,
            remarks = ?
         WHERE id = ?`,
        [
            data.student_id,
            data.subject_id,
            data.teacher_id || null,
            data.semester_id || null,
            data.assignment_id || null,
            data.attendance_score ?? null,
            data.midterm_score ?? null,
            data.final_score ?? null,
            data.total_score ?? null,
            data.letter_grade || null,
            data.remarks || null,
            id
        ]
    );

    return result.affectedRows > 0;
};

const remove = async (id) => {
    const [result] = await pool.execute(
        'DELETE FROM grades WHERE id = ?',
        [id]
    );

    return result.affectedRows > 0;
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};