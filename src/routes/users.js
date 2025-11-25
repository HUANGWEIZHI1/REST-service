const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// 特殊路由（需放在/:id之前）
router.get('/jobs', userController.getAllJobs); // 获取所有职位类型
router.get('/range', userController.getUsersByUserIdRange); // 范围查询
router.get('/username/:username', userController.getUserByUsername); // 按username查询

// 通用ID路由（放在最后）
router.get('/:id', userController.getUserById); // 按_id查询

// 其他路由
router.post('/', userController.createUser);
router.get('/', userController.getAllUsers);

module.exports = router;