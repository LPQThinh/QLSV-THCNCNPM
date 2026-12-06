
const express = require('express');
const studentController = require('../controllers/student.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

const router = express.Router();

router.use(authMiddleware);

// ADMIN, TEACHER, STUDENT được xem danh sách trong phạm vi được phép
router.get(
    '/classes',
    roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'),
    studentController.getClasses
);

router.get(
    '/faculties',
    roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'),
    studentController.getFaculties
);

router.get(
    '/',
    roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'),
    studentController.getAllStudents
);

router.get(
    '/:id',
    roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'),
    studentController.getStudentById
);

// Chỉ ADMIN được thêm, sửa, xóa sinh viên
router.post(
    '/',
    roleMiddleware('ADMIN'),
    studentController.createStudent
);

router.put(
    '/:id',
    roleMiddleware('ADMIN'),
    studentController.updateStudent
);

router.delete(
    '/:id',
    roleMiddleware('ADMIN'),
    studentController.deleteStudent
);

module.exports = router;
