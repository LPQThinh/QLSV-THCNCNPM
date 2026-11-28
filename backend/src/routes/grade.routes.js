const express = require('express');
const router = express.Router();

const gradeController = require('../controllers/grade.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);
router.use(roleMiddleware('ADMIN'));

router.get('/', gradeController.getAll);
router.get('/:id', gradeController.getById);
router.post('/', gradeController.create);
router.put('/:id', gradeController.update);
router.delete('/:id', gradeController.remove);

module.exports = router;