const express = require('express');
const router = express.Router();
const TaskController = require('../controllers/task.controller');
const { authenticate } = require('../middleware/auth.middleware');

router.use(authenticate);

router.post('/', TaskController.createTask);
router.get('/', TaskController.getTasks);
router.patch('/:id', TaskController.updateTasks);
router.delete('/:id', TaskController.deleteTask);
router.get('/status/:statusId', TaskController.getTasksByStatus);

module.exports = router;