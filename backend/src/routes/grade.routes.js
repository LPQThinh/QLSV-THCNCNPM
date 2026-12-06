const express = require('express');
const router = express.Router();

const gradeController = require('../controllers/grade.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);

// Cả ba vai trò đều được xem điểm.
// Chỉ ADMIN được thay đổi dữ liệu điểm.
router.get('/', gradeController.getAll);
router.get('/:id', gradeController.getById);

router.post(
    '/',
    roleMiddleware('ADMIN'),
    gradeController.create
);

router.put(
    '/:id',
    roleMiddleware('ADMIN'),
    gradeController.update
);

router.delete(
    '/:id',
    roleMiddleware('ADMIN'),
    gradeController.remove
);

module.exports = router;