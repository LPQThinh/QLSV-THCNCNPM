
const express = require('express');
const router = express.Router();

const classController = require('../controllers/class.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);

// Cả 3 vai trò được xem lớp
router.get('/', roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'), classController.getAll);
router.get('/:id', roleMiddleware('ADMIN', 'TEACHER', 'STUDENT'), classController.getById);

// Chỉ ADMIN được quản lý lớp
router.post('/', roleMiddleware('ADMIN'), classController.create);
router.put('/:id', roleMiddleware('ADMIN'), classController.update);
router.delete('/:id', roleMiddleware('ADMIN'), classController.remove);

module.exports = router;
