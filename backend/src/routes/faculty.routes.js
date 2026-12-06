
const express = require('express');
const router = express.Router();

const facultyController = require('../controllers/faculty.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);

// Cả 3 vai trò được xem khoa
router.get('/', roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'), facultyController.getAllFaculties);
router.get('/:id', roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'), facultyController.getFacultyById);

// Chỉ ADMIN được quản lý khoa
router.post('/', roleMiddleware('ADMIN'), facultyController.createFaculty);
router.put('/:id', roleMiddleware('ADMIN'), facultyController.updateFaculty);
router.delete('/:id', roleMiddleware('ADMIN'), facultyController.deleteFaculty);

module.exports = router;
