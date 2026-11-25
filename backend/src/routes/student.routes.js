
const express = require('express');
const studentController = require('../controllers/student.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

const router = express.Router();

router.get(
    '/',
    authMiddleware,
    roleMiddleware('ADMIN'),
    studentController.getAllStudents
);

router.get(
    '/:id',
    authMiddleware,
    roleMiddleware('ADMIN'),
    studentController.getStudentById
);

module.exports = router;
