// backend/models/User.js
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs'; // 引入 bcrypt
import dotenv from 'dotenv';
dotenv.config(); // 加载 .env 配置文件




// 创建一个用户的数据模型（Schema）
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true, // 必填
    trim: true,     // 去除首尾空格
  },
  lastName: {
    type: String,
    required: true,
    trim: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,   // 不允许重复
    lowercase: true // 自动转小写
  },
  password: {
    type: String,
    required: true, // 存储 bcrypt 加密后的密码
  }
}, {
  timestamps: true // 自动添加 createdAt 和 updatedAt 字段
});

// 在保存用户之前对密码进行加密
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    console.log('🔐 加密后的密码:', this.password);
    next();
  } catch (err) {
    return next(err); // 确保错误被传递出去，避免数据库写入失败却不知原因
  }
});

// 密码验证
userSchema.methods.comparePassword = function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};
const collectionName = process.env.MONGO_COLLECTION_NAME || 'UserInfo';

// 将 schema 转换成模型并导出
const User = mongoose.model('User', userSchema, collectionName);


export default User;
