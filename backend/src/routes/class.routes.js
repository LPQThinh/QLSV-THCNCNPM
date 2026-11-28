const express = require('express');
const router = express.Router();

const classController = require('../controllers/class.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

router.get('/', classController.getAll);
router.get('/:id', classController.getById);
router.post('/', classController.create);
router.put('/:id', classController.update);
router.delete('/:id', classController.remove);

module.exports = router;