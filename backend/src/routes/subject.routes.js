const express = require('express');
const router = express.Router();

const subjectController = require('../controllers/subject.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');

router.use(authMiddleware);

router.get('/', subjectController.getAll);
router.get('/:id', subjectController.getById);

router.post(
    '/',
    roleMiddleware('ADMIN'),
    subjectController.create
);

router.put(
    '/:id',
    roleMiddleware('ADMIN'),
    subjectController.update
);

router.delete(
    '/:id',
    roleMiddleware('ADMIN'),
    subjectController.remove
);

module.exports = router;