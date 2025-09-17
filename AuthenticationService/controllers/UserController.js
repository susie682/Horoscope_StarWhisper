// backend/controllers/userController.js
import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import UserProfile from '../models/UserProfile.js';

// 注册新用户的控制器函数
export const registerUser = async (req, res) => {
  // 从请求体中获取前端传来的数据
  const { firstName, lastName, email, password } = req.body;

  try {
    // 1. 检查该邮箱是否已注册过
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: '用户已存在，请登录。' });
    }

    // 2. 创建新的用户对象
    const newUser = new User({
      firstName,
      lastName,
      email,
      password 
    });

    // 3. 保存用户到数据库
    await newUser.save();
    console.log('✅ 注册后密码:', newUser.password); // 应该是加密过的

    //  返回成功信息 + 用户邮箱
    res.status(201).json({ message: '注册成功！', email: newUser.email });

  } catch (error) {
    console.error('注册时出错:', error);
    res.status(500).json({ message: '服务器内部错误。' });
  }
};



const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret_key';

export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({ message: 'User not found.' });
    }
    console.log('🧾 登录尝试密码:', password);
    console.log('🔍 登录时数据库中存储的密码:', user.password); // ✅ 添加这行

    // 密码比对
    //const isMatch = await bcrypt.compare(password, user.password);
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      console.log('❌ 密码比对失败');
      return res.status(400).json({ message: 'Password is wrong' });
    }

    // 创建 JWT
    const token = jwt.sign(
      { userId: user._id, email: user.email },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({ token }); // 返回 token
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Internal server error.' });
  }
};
