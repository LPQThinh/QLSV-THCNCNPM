
CREATE DATABASE IF NOT EXISTS qlsv
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE qlsv;

SET FOREIGN_KEY_CHECKS = 0;

DROP TABLE IF EXISTS grades;
DROP TABLE IF EXISTS teaching_assignments;
DROP TABLE IF EXISTS students;
DROP TABLE IF EXISTS teachers;
DROP TABLE IF EXISTS subjects;
DROP TABLE IF EXISTS classes;
DROP TABLE IF EXISTS faculties;
DROP TABLE IF EXISTS users;

SET FOREIGN_KEY_CHECKS = 1;

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    email VARCHAR(150) UNIQUE,
    phone VARCHAR(20),
    `role` ENUM('ADMIN', 'TEACHER', 'STUDENT') NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE faculties (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    faculty_code VARCHAR(20) NOT NULL UNIQUE,
    faculty_name VARCHAR(150) NOT NULL,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE classes (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    class_code VARCHAR(30) NOT NULL UNIQUE,
    class_name VARCHAR(150) NOT NULL,
    faculty_id BIGINT UNSIGNED NOT NULL,
    academic_year VARCHAR(20),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_classes_faculty
        FOREIGN KEY (faculty_id) REFERENCES faculties(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE students (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    student_code VARCHAR(30) NOT NULL UNIQUE,
    user_id BIGINT UNSIGNED UNIQUE,
    class_id BIGINT UNSIGNED NOT NULL,
    date_of_birth DATE,
    gender ENUM('MALE', 'FEMALE', 'OTHER'),
    address VARCHAR(255),
    enrollment_date DATE,
    status ENUM('STUDYING', 'RESERVED', 'GRADUATED', 'DROPPED') NOT NULL DEFAULT 'STUDYING',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_students_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_students_class
        FOREIGN KEY (class_id) REFERENCES classes(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE teachers (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    teacher_code VARCHAR(30) NOT NULL UNIQUE,
    user_id BIGINT UNSIGNED UNIQUE,
    faculty_id BIGINT UNSIGNED NOT NULL,
    date_of_birth DATE,
    gender ENUM('MALE', 'FEMALE', 'OTHER'),
    address VARCHAR(255),
    academic_title VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_teachers_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON UPDATE CASCADE ON DELETE SET NULL,
    CONSTRAINT fk_teachers_faculty
        FOREIGN KEY (faculty_id) REFERENCES faculties(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE subjects (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    subject_code VARCHAR(30) NOT NULL UNIQUE,
    subject_name VARCHAR(150) NOT NULL,
    credits TINYINT UNSIGNED NOT NULL DEFAULT 3,
    description TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE teaching_assignments (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    teacher_id BIGINT UNSIGNED NOT NULL,
    class_id BIGINT UNSIGNED NOT NULL,
    subject_id BIGINT UNSIGNED NOT NULL,
    academic_year VARCHAR(20) NOT NULL,
    semester TINYINT UNSIGNED NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_assignment_semester CHECK (semester IN (1, 2, 3)),
    CONSTRAINT uq_teaching_assignment
        UNIQUE (teacher_id, class_id, subject_id, academic_year, semester),
    CONSTRAINT fk_assignments_teacher
        FOREIGN KEY (teacher_id) REFERENCES teachers(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_assignments_class
        FOREIGN KEY (class_id) REFERENCES classes(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_assignments_subject
        FOREIGN KEY (subject_id) REFERENCES subjects(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE TABLE grades (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    teaching_assignment_id BIGINT UNSIGNED NOT NULL,
    student_id BIGINT UNSIGNED NOT NULL,
    grade_type ENUM('ATTENDANCE', 'MIDTERM', 'FINAL', 'OTHER') NOT NULL,
    score DECIMAL(4,2) NOT NULL,
    comments VARCHAR(500),
    graded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_grade_score CHECK (score >= 0 AND score <= 10),
    CONSTRAINT uq_grade_component
        UNIQUE (teaching_assignment_id, student_id, grade_type),
    CONSTRAINT fk_grades_assignment
        FOREIGN KEY (teaching_assignment_id) REFERENCES teaching_assignments(id)
        ON UPDATE CASCADE ON DELETE RESTRICT,
    CONSTRAINT fk_grades_student
        FOREIGN KEY (student_id) REFERENCES students(id)
        ON UPDATE CASCADE ON DELETE RESTRICT
) ENGINE=InnoDB;

CREATE INDEX idx_students_class_id ON students(class_id);
CREATE INDEX idx_teachers_faculty_id ON teachers(faculty_id);
CREATE INDEX idx_assignments_class_subject ON teaching_assignments(class_id, subject_id);
CREATE INDEX idx_grades_student_id ON grades(student_id);

-- Tai khoan mau
-- Can thay password_hash bang BCrypt hash hop le truoc khi dang nhap.
INSERT INTO users (username, password_hash, full_name, email, `role`)
VALUES
('admin', '$2b$10$REPLACE_WITH_REAL_BCRYPT_HASH', 'Administrator', 'admin@example.com', 'ADMIN');

-- Du lieu mau
INSERT INTO faculties (faculty_code, faculty_name, description)
VALUES ('CNTT', 'Cong nghe thong tin', 'Khoa Cong nghe thong tin');

INSERT INTO classes (class_code, class_name, faculty_id, academic_year)
VALUES ('CNTT-K2026', 'Cong nghe thong tin K2026', 1, '2026-2030');

INSERT INTO subjects (subject_code, subject_name, credits, description)
VALUES ('CTDL', 'Cau truc du lieu va giai thuat', 3, 'Mon hoc co so nganh');

INSERT INTO teachers (teacher_code, user_id, faculty_id, academic_title)
VALUES ('GV001', NULL, 1, 'Giang vien');

INSERT INTO students (student_code, user_id, class_id, enrollment_date)
VALUES ('SV001', NULL, 1, '2026-09-01');

INSERT INTO teaching_assignments (teacher_id, class_id, subject_id, academic_year, semester)
VALUES (1, 1, 1, '2026-2030', 1);

INSERT INTO grades (teaching_assignment_id, student_id, grade_type, score, comments)
VALUES (1, 1, 'MIDTERM', 8.50, 'Diem mau de kiem tra');
