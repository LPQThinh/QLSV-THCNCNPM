const express = require('express');
const router = express.Router();

const facultyController = require('../controllers/faculty.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

router.get('/', facultyController.getAll);
router.get('/:id', facultyController.getById);
router.post('/', facultyController.create);
router.put('/:id', facultyController.update);
router.delete('/:id', facultyController.remove);

module.exports = router;