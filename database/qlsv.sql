CREATE DATABASE IF NOT EXISTS qlsv
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE qlsv;

-- =====================================================
-- 1. TAI KHOAN
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE,
    phone VARCHAR(20),
    role ENUM('ADMIN', 'TEACHER', 'STUDENT') NOT NULL DEFAULT 'STUDENT',
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 2. KHOA
-- =====================================================
CREATE TABLE IF NOT EXISTS faculties (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    faculty_code VARCHAR(30) NOT NULL UNIQUE,
    faculty_name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 3. LOP
-- =====================================================
CREATE TABLE IF NOT EXISTS classes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    class_code VARCHAR(30) NOT NULL UNIQUE,
    class_name VARCHAR(150) NOT NULL,
    faculty_id BIGINT NOT NULL,
    academic_year VARCHAR(20),
    description TEXT,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_classes_faculties
        FOREIGN KEY (faculty_id) REFERENCES faculties(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 4. SINH VIEN
-- =====================================================
CREATE TABLE IF NOT EXISTS students (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_code VARCHAR(30) NOT NULL UNIQUE,
    user_id BIGINT UNIQUE,
    class_id BIGINT NOT NULL,
    date_of_birth DATE,
    gender ENUM('MALE', 'FEMALE', 'OTHER') DEFAULT 'OTHER',
    address VARCHAR(255),
    enrollment_date DATE,
    status ENUM('ACTIVE', 'INACTIVE', 'GRADUATED', 'SUSPENDED') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_students_users
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_students_classes
        FOREIGN KEY (class_id) REFERENCES classes(id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 5. GIANG VIEN
-- =====================================================
CREATE TABLE IF NOT EXISTS teachers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    teacher_code VARCHAR(30) NOT NULL UNIQUE,
    user_id BIGINT UNIQUE,
    faculty_id BIGINT,
    degree VARCHAR(100),
    specialization VARCHAR(150),
    hire_date DATE,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_teachers_users
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
    CONSTRAINT fk_teachers_faculties
        FOREIGN KEY (faculty_id) REFERENCES faculties(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 6. MON HOC
-- =====================================================
CREATE TABLE IF NOT EXISTS subjects (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    subject_code VARCHAR(30) NOT NULL UNIQUE,
    subject_name VARCHAR(150) NOT NULL,
    credits INT NOT NULL DEFAULT 3,
    description TEXT,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 7. NAM HOC
-- =====================================================
CREATE TABLE IF NOT EXISTS academic_years (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    year_name VARCHAR(20) NOT NULL UNIQUE,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 8. HOC KY
-- =====================================================
CREATE TABLE IF NOT EXISTS semesters (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    semester_name VARCHAR(50) NOT NULL,
    academic_year_id BIGINT NOT NULL,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    CONSTRAINT fk_semesters_academic_years
        FOREIGN KEY (academic_year_id) REFERENCES academic_years(id),
    UNIQUE KEY uq_semester_year (semester_name, academic_year_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 9. PHAN CONG GIANG DAY
-- =====================================================
CREATE TABLE IF NOT EXISTS teaching_assignments (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    teacher_id BIGINT NOT NULL,
    subject_id BIGINT NOT NULL,
    class_id BIGINT NOT NULL,
    semester_id BIGINT,
    start_date DATE,
    end_date DATE,
    status ENUM('ACTIVE', 'INACTIVE') NOT NULL DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_assignments_teachers
        FOREIGN KEY (teacher_id) REFERENCES teachers(id),
    CONSTRAINT fk_assignments_subjects
        FOREIGN KEY (subject_id) REFERENCES subjects(id),
    CONSTRAINT fk_assignments_classes
        FOREIGN KEY (class_id) REFERENCES classes(id),
    CONSTRAINT fk_assignments_semesters
        FOREIGN KEY (semester_id) REFERENCES semesters(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 10. DIEM
-- =====================================================
CREATE TABLE IF NOT EXISTS grades (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_id BIGINT NOT NULL,
    subject_id BIGINT NOT NULL,
    teacher_id BIGINT,
    semester_id BIGINT,
    assignment_id BIGINT,
    attendance_score DECIMAL(4,2),
    midterm_score DECIMAL(4,2),
    final_score DECIMAL(4,2),
    total_score DECIMAL(4,2),
    letter_grade VARCHAR(5),
    remarks TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_grades_students
        FOREIGN KEY (student_id) REFERENCES students(id),
    CONSTRAINT fk_grades_subjects
        FOREIGN KEY (subject_id) REFERENCES subjects(id),
    CONSTRAINT fk_grades_teachers
        FOREIGN KEY (teacher_id) REFERENCES teachers(id) ON DELETE SET NULL,
    CONSTRAINT fk_grades_semesters
        FOREIGN KEY (semester_id) REFERENCES semesters(id) ON DELETE SET NULL,
    CONSTRAINT fk_grades_assignments
        FOREIGN KEY (assignment_id) REFERENCES teaching_assignments(id) ON DELETE SET NULL,
    UNIQUE KEY uq_grade_student_subject_semester (student_id, subject_id, semester_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- 11. DU LIEU DANH MUC MAU
-- =====================================================
INSERT INTO faculties (faculty_code, faculty_name, description)
VALUES
('CNTT', 'Công nghệ thông tin', 'Khoa Công nghệ thông tin'),
('QTKD', 'Quản trị kinh doanh', 'Khoa Quản trị kinh doanh'),
('KT', 'Kế toán', 'Khoa Kế toán'),
('NN', 'Ngoại ngữ', 'Khoa Ngoại ngữ')
ON DUPLICATE KEY UPDATE faculty_name = VALUES(faculty_name);

INSERT INTO classes (class_code, class_name, faculty_id, academic_year, status)
SELECT 'CNTT01', 'Công nghệ thông tin 01', f.id, '2026-2027', 'ACTIVE'
FROM faculties f WHERE f.faculty_code = 'CNTT'
ON DUPLICATE KEY UPDATE class_name = VALUES(class_name);

INSERT INTO classes (class_code, class_name, faculty_id, academic_year, status)
SELECT 'CNTT02', 'Công nghệ thông tin 02', f.id, '2026-2027', 'ACTIVE'
FROM faculties f WHERE f.faculty_code = 'CNTT'
ON DUPLICATE KEY UPDATE class_name = VALUES(class_name);

INSERT INTO subjects (subject_code, subject_name, credits, status)
VALUES
('CTDL', 'Cấu trúc dữ liệu và giải thuật', 3, 'ACTIVE'),
('CSDL', 'Cơ sở dữ liệu', 3, 'ACTIVE'),
('LTW', 'Lập trình Web', 3, 'ACTIVE'),
('CNPM', 'Công nghệ phần mềm', 3, 'ACTIVE'),
('MMT', 'Mạng máy tính', 3, 'ACTIVE')
ON DUPLICATE KEY UPDATE subject_name = VALUES(subject_name);

INSERT INTO academic_years (year_name, start_date, end_date, status)
VALUES ('2026-2027', '2026-09-01', '2027-06-30', 'ACTIVE')
ON DUPLICATE KEY UPDATE year_name = VALUES(year_name);

INSERT INTO semesters (semester_name, academic_year_id, start_date, end_date, status)
SELECT 'Học kỳ 1', id, '2026-09-01', '2027-01-15', 'ACTIVE'
FROM academic_years WHERE year_name = '2026-2027'
ON DUPLICATE KEY UPDATE start_date = VALUES(start_date), end_date = VALUES(end_date);

INSERT INTO semesters (semester_name, academic_year_id, start_date, end_date, status)
SELECT 'Học kỳ 2', id, '2027-02-01', '2027-06-30', 'ACTIVE'
FROM academic_years WHERE year_name = '2026-2027'
ON DUPLICATE KEY UPDATE start_date = VALUES(start_date), end_date = VALUES(end_date);

-- =====================================================
-- 12. TAI KHOAN MAU
-- Mat khau cac tai khoan mau: admin123
-- =====================================================
INSERT INTO users (username, password_hash, full_name, email, phone, role, status)
VALUES
('admin', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Quản trị viên', 'admin@qlsv.com', NULL, 'ADMIN', 'ACTIVE'),
('gv001', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Nguyễn Văn An', 'an.gv@qlsv.com', '0901000001', 'TEACHER', 'ACTIVE'),
('gv002', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Trần Thị Bình', 'binh.gv@qlsv.com', '0901000002', 'TEACHER', 'ACTIVE'),
('gv003', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Lê Văn Cường', 'cuong.gv@qlsv.com', '0901000003', 'TEACHER', 'ACTIVE'),
('sv001', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Nguyễn Minh Anh', 'anh.sv@qlsv.com', '0911000001', 'STUDENT', 'ACTIVE'),
('sv002', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Trần Quốc Bảo', 'bao.sv@qlsv.com', '0911000002', 'STUDENT', 'ACTIVE'),
('sv003', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Phạm Ngọc Châu', 'chau.sv@qlsv.com', '0911000003', 'STUDENT', 'ACTIVE'),
('sv004', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Hoàng Gia Huy', 'huy.sv@qlsv.com', '0911000004', 'STUDENT', 'ACTIVE'),
('sv005', '$2b$10$TXUw3YN.uG82yP5OTc8BgusYIuk3MJ9ASSFgVUReeqcr/w/UlK17C', 'Đỗ Thanh Mai', 'mai.sv@qlsv.com', '0911000005', 'STUDENT', 'ACTIVE')
ON DUPLICATE KEY UPDATE
    full_name = VALUES(full_name),
    role = VALUES(role),
    status = VALUES(status);

-- =====================================================
-- 13. DU LIEU GIANG VIEN
-- =====================================================
INSERT INTO teachers (teacher_code, user_id, faculty_id, degree, specialization, hire_date, status)
SELECT 'GV001', u.id, f.id, 'Thạc sĩ', 'Công nghệ phần mềm', '2020-01-10', 'ACTIVE'
FROM users u JOIN faculties f ON f.faculty_code = 'CNTT'
WHERE u.username = 'gv001'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), faculty_id = VALUES(faculty_id);

INSERT INTO teachers (teacher_code, user_id, faculty_id, degree, specialization, hire_date, status)
SELECT 'GV002', u.id, f.id, 'Tiến sĩ', 'Cơ sở dữ liệu', '2019-03-15', 'ACTIVE'
FROM users u JOIN faculties f ON f.faculty_code = 'CNTT'
WHERE u.username = 'gv002'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), faculty_id = VALUES(faculty_id);

INSERT INTO teachers (teacher_code, user_id, faculty_id, degree, specialization, hire_date, status)
SELECT 'GV003', u.id, f.id, 'Thạc sĩ', 'Quản trị kinh doanh', '2021-06-20', 'ACTIVE'
FROM users u JOIN faculties f ON f.faculty_code = 'QTKD'
WHERE u.username = 'gv003'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), faculty_id = VALUES(faculty_id);

-- =====================================================
-- 14. DU LIEU SINH VIEN
-- =====================================================
INSERT INTO students (student_code, user_id, class_id, date_of_birth, gender, address, enrollment_date, status)
SELECT 'SV001', u.id, c.id, '2005-02-15', 'MALE', 'Quy Nhon', '2023-09-01', 'ACTIVE'
FROM users u JOIN classes c ON c.class_code = 'CNTT01'
WHERE u.username = 'sv001'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), class_id = VALUES(class_id);

INSERT INTO students (student_code, user_id, class_id, date_of_birth, gender, address, enrollment_date, status)
SELECT 'SV002', u.id, c.id, '2005-05-20', 'MALE', 'Gia Lai', '2023-09-01', 'ACTIVE'
FROM users u JOIN classes c ON c.class_code = 'CNTT01'
WHERE u.username = 'sv002'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), class_id = VALUES(class_id);

INSERT INTO students (student_code, user_id, class_id, date_of_birth, gender, address, enrollment_date, status)
SELECT 'SV003', u.id, c.id, '2005-08-10', 'FEMALE', 'Phu Yen', '2023-09-01', 'ACTIVE'
FROM users u JOIN classes c ON c.class_code = 'CNTT01'
WHERE u.username = 'sv003'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), class_id = VALUES(class_id);

INSERT INTO students (student_code, user_id, class_id, date_of_birth, gender, address, enrollment_date, status)
SELECT 'SV004', u.id, c.id, '2004-11-25', 'MALE', 'Da Nang', '2023-09-01', 'ACTIVE'
FROM users u JOIN classes c ON c.class_code = 'CNTT02'
WHERE u.username = 'sv004'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), class_id = VALUES(class_id);

INSERT INTO students (student_code, user_id, class_id, date_of_birth, gender, address, enrollment_date, status)
SELECT 'SV005', u.id, c.id, '2005-04-12', 'FEMALE', 'Quang Ngai', '2023-09-01', 'ACTIVE'
FROM users u JOIN classes c ON c.class_code = 'CNTT02'
WHERE u.username = 'sv005'
ON DUPLICATE KEY UPDATE user_id = VALUES(user_id), class_id = VALUES(class_id);

-- =====================================================
-- 15. PHAN CONG GIANG DAY
-- =====================================================
INSERT INTO teaching_assignments (teacher_id, subject_id, class_id, semester_id, start_date, end_date, status)
SELECT t.id, s.id, c.id, se.id, se.start_date, se.end_date, 'ACTIVE'
FROM teachers t
JOIN subjects s ON s.subject_code = 'CSDL'
JOIN classes c ON c.class_code = 'CNTT01'
JOIN semesters se ON se.semester_name = 'Học kỳ 1'
JOIN academic_years ay ON ay.id = se.academic_year_id AND ay.year_name = '2026-2027'
WHERE t.teacher_code = 'GV002'
AND NOT EXISTS (
    SELECT 1 FROM teaching_assignments a
    WHERE a.teacher_id = t.id AND a.subject_id = s.id
      AND a.class_id = c.id AND a.semester_id = se.id
);

INSERT INTO teaching_assignments (teacher_id, subject_id, class_id, semester_id, start_date, end_date, status)
SELECT t.id, s.id, c.id, se.id, se.start_date, se.end_date, 'ACTIVE'
FROM teachers t
JOIN subjects s ON s.subject_code = 'LTW'
JOIN classes c ON c.class_code = 'CNTT01'
JOIN semesters se ON se.semester_name = 'Học kỳ 1'
JOIN academic_years ay ON ay.id = se.academic_year_id AND ay.year_name = '2026-2027'
WHERE t.teacher_code = 'GV001'
AND NOT EXISTS (
    SELECT 1 FROM teaching_assignments a
    WHERE a.teacher_id = t.id AND a.subject_id = s.id
      AND a.class_id = c.id AND a.semester_id = se.id
);

INSERT INTO teaching_assignments (teacher_id, subject_id, class_id, semester_id, start_date, end_date, status)
SELECT t.id, s.id, c.id, se.id, se.start_date, se.end_date, 'ACTIVE'
FROM teachers t
JOIN subjects s ON s.subject_code = 'CNPM'
JOIN classes c ON c.class_code = 'CNTT02'
JOIN semesters se ON se.semester_name = 'Học kỳ 1'
JOIN academic_years ay ON ay.id = se.academic_year_id AND ay.year_name = '2026-2027'
WHERE t.teacher_code = 'GV001'
AND NOT EXISTS (
    SELECT 1 FROM teaching_assignments a
    WHERE a.teacher_id = t.id AND a.subject_id = s.id
      AND a.class_id = c.id AND a.semester_id = se.id
);

-- =====================================================
-- 16. DIEM MAU
-- =====================================================
INSERT INTO grades
(student_id, subject_id, teacher_id, semester_id, assignment_id,
 attendance_score, midterm_score, final_score, total_score, letter_grade, remarks)
SELECT st.id, su.id, t.id, se.id, a.id,
       9.00, 8.00, 8.00, 8.30, 'B+', 'Đạt'
FROM students st
JOIN subjects su ON su.subject_code = 'CSDL'
JOIN teachers t ON t.teacher_code = 'GV002'
JOIN semesters se ON se.semester_name = 'Học kỳ 1'
JOIN academic_years ay ON ay.id = se.academic_year_id AND ay.year_name = '2026-2027'
JOIN teaching_assignments a ON a.teacher_id = t.id AND a.subject_id = su.id
    AND a.class_id = st.class_id AND a.semester_id = se.id
WHERE st.student_code = 'SV001'
AND NOT EXISTS (
    SELECT 1 FROM grades g
    WHERE g.student_id = st.id AND g.subject_id = su.id AND g.semester_id = se.id
);

INSERT INTO grades
(student_id, subject_id, teacher_id, semester_id, assignment_id,
 attendance_score, midterm_score, final_score, total_score, letter_grade, remarks)
SELECT st.id, su.id, t.id, se.id, a.id,
       8.00, 7.00, 8.00, 7.70, 'B', 'Đạt'
FROM students st
JOIN subjects su ON su.subject_code = 'CSDL'
JOIN teachers t ON t.teacher_code = 'GV002'
JOIN semesters se ON se.semester_name = 'Học kỳ 1'
JOIN academic_years ay ON ay.id = se.academic_year_id AND ay.year_name = '2026-2027'
JOIN teaching_assignments a ON a.teacher_id = t.id AND a.subject_id = su.id
    AND a.class_id = st.class_id AND a.semester_id = se.id
WHERE st.student_code = 'SV002'
AND NOT EXISTS (
    SELECT 1 FROM grades g
    WHERE g.student_id = st.id AND g.subject_id = su.id AND g.semester_id = se.id
);

INSERT INTO grades
(student_id, subject_id, teacher_id, semester_id, assignment_id,
 attendance_score, midterm_score, final_score, total_score, letter_grade, remarks)
SELECT st.id, su.id, t.id, se.id, a.id,
       9.00, 9.00, 9.00, 9.00, 'A', 'Xuất sắc'
FROM students st
JOIN subjects su ON su.subject_code = 'CNPM'
JOIN teachers t ON t.teacher_code = 'GV001'
JOIN semesters se ON se.semester_name = 'Học kỳ 1'
JOIN academic_years ay ON ay.id = se.academic_year_id AND ay.year_name = '2026-2027'
JOIN teaching_assignments a ON a.teacher_id = t.id AND a.subject_id = su.id
    AND a.class_id = st.class_id AND a.semester_id = se.id
WHERE st.student_code = 'SV004'
AND NOT EXISTS (
    SELECT 1 FROM grades g
    WHERE g.student_id = st.id AND g.subject_id = su.id AND g.semester_id = se.id
);

-- =====================================================
-- 17. KIEM TRA SO LUONG DU LIEU
-- =====================================================
SELECT 'users' AS table_name, COUNT(*) AS total FROM users
UNION ALL SELECT 'faculties', COUNT(*) FROM faculties
UNION ALL SELECT 'classes', COUNT(*) FROM classes
UNION ALL SELECT 'students', COUNT(*) FROM students
UNION ALL SELECT 'teachers', COUNT(*) FROM teachers
UNION ALL SELECT 'subjects', COUNT(*) FROM subjects
UNION ALL SELECT 'academic_years', COUNT(*) FROM academic_years
UNION ALL SELECT 'semesters', COUNT(*) FROM semesters
UNION ALL SELECT 'teaching_assignments', COUNT(*) FROM teaching_assignments
UNION ALL SELECT 'grades', COUNT(*) FROM grades;

-- =====================================================
-- 18. TAI KHOAN DEMO TEACHER VA STUDENT
-- Teacher: teacher / teacher123
-- Student: student / student123
-- =====================================================
INSERT INTO users (username, password_hash, full_name, email, phone, role, status)
VALUES
('teacher', '$2b$10$GuH.wpfFioqTAUl6Q4FuYOG3AiNrQu0p8ymCc4.GDyXkB/FNCMHl2', 'Giảng viên Demo', 'teacher@qlsv.com', '0909000001', 'TEACHER', 'ACTIVE'),
('student', '$2b$10$0EJ6QdDfuGYS7cFabeUwBu1ZSMeGUL8O0krUA./iGS3svfeRtxkd2', 'Sinh viên Demo', 'student@qlsv.com', '0919000001', 'STUDENT', 'ACTIVE')
ON DUPLICATE KEY UPDATE
    password_hash = VALUES(password_hash),
    full_name = VALUES(full_name),
    role = VALUES(role),
    status = VALUES(status);

-- Tao ho so giang vien va lien ket voi tai khoan teacher
INSERT INTO teachers (teacher_code, user_id, faculty_id, degree, specialization, hire_date, status)
SELECT 'GV_DEMO', u.id, f.id, 'Thạc sĩ', 'Công nghệ thông tin', '2026-01-01', 'ACTIVE'
FROM users u
JOIN faculties f ON f.faculty_code = 'CNTT'
WHERE u.username = 'teacher'
ON DUPLICATE KEY UPDATE
    user_id = VALUES(user_id),
    faculty_id = VALUES(faculty_id),
    status = VALUES(status);

-- Tao ho so sinh vien va lien ket voi tai khoan student
INSERT INTO students (student_code, user_id, class_id, date_of_birth, gender, address, enrollment_date, status)
SELECT 'SV_DEMO', u.id, c.id, '2005-01-01', 'OTHER', 'Việt Nam', '2026-09-01', 'ACTIVE'
FROM users u
JOIN classes c ON c.class_code = 'CNTT01'
WHERE u.username = 'student'
ON DUPLICATE KEY UPDATE
    user_id = VALUES(user_id),
    class_id = VALUES(class_id),
    status = VALUES(status);

SELECT username, full_name, role, status
FROM users
WHERE username IN ('teacher', 'student');
