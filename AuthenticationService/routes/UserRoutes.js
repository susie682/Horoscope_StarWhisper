// routes/userRoutes.js

import express from 'express';
import { registerUser } from '../controllers/UserController.js';// 导入控制器
import { loginUser } from '../controllers/UserController.js';

const router = express.Router();



// 临时测试接口
router.get('/test', (req, res) => {
    res.json({ message: 'Route working!' });
  });

// 定义注册路由 POST /api/users/signup
router.post('/signup', registerUser);

// 定义登录路由 POST /api/users/login,该路由会调用 loginUser 函数
// 该函数会验证用户的邮箱和密码
// 如果验证成功，则返回 JWT token
router.post('/login', loginUser);

// 导出路由供 index.js 使用
export default router;
