import express from 'express';
import { createProfile, updateProfile, getProfile} from '../controllers/ProfileController.js';
import verifyToken from '../middlewares/AuthMiddleware.js'; // 引入中间件

const router = express.Router();

//所有请求都要带上有效 token 才能访问
router.post('/', verifyToken, createProfile);      // 需要登录才可创建

//获取用户星盘资料（根据 email 查询）
router.get('/:email', verifyToken, getProfile);

//更新用户星盘资料（根据 email 更新）
router.put('/:email', verifyToken, updateProfile);

export default router;
