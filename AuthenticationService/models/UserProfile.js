// backend/models/UserProfile.js
import mongoose from 'mongoose';

// 从环境变量中读取集合名，默认值为 'UserInfo'
const collectionName = process.env.MONGO_COLLECTION_NAME || 'UserInfo';

// 用户星座个人资料表
const UserProfileSchema = new mongoose.Schema({
  email: { type: String, required: true },
  nickName: {
    type: String,
    required: true,
  },
  // 新增：gender 字段
  gender: {
    type: String,
    enum: ['girl', 'boy'], // 限制只能是这2个值
    required: true,
  },
  dateOfBirth: {
    type: String,
    required: true,
  },
  timeOfBirth: {
    type: String,
    required: true,
  },
  placeOfBirth: {
    type: String,
    required: true,
  },
  currentResidence: {
    type: String,
    required: true,
  },
  timeZone: {
    type: String,
    required: true,
  },
  // 新增：relationship 字段
  relationship: {
    type: String,
    enum: ['self', 'friends','couples','boyfriend','girlfriend', 'parents', 'relatives', 'classmates'], // 限制只能是这几个值
    default: 'self', // 默认是自己
    required: true,
  },
}, {
  timestamps: true,
  collection: collectionName, // 指定 MongoDB 里的表名
});

const UserProfile = mongoose.model('UserProfile', UserProfileSchema);

export default UserProfile;