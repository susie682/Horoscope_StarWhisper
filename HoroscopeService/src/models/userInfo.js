// ✅ src/models/UserInfo.js
import mongoose from 'mongoose';

const collectionName = process.env.MONGO_COLLECTION_NAME || 'UserInfo-Test';
const dbName = process.env.MONGODB_DB_NAME || 'Test';

// 1. 定义 Schema（独立定义，不立即注册）
const UserProfileSchema = new mongoose.Schema({
  email: { type: String, required: true },
  nickName: { type: String, required: true },
  dateOfBirth: { type: String, required: true },
  timeOfBirth: { type: String, required: true },
  placeOfBirth: { type: String, required: true },
  currentResidence: { type: String, required: true },
  timeZone: { type: String, required: true },
  relationship: {
    type: String,
    enum: [
      'self', 'friends', 'couples',
      'boyfriend', 'girlfriend', 'parents',
      'relatives', 'classmates'
    ],
    default: 'self',
    required: true
  }
}, {
  timestamps: true,
  collection: collectionName
});

// 2. 使用 useDb 注册模型，避免重复注册
let UserInfo;
try {
  const db = mongoose.connection.useDb(dbName);
  UserInfo = db.models.UserProfile || db.model('UserProfile', UserProfileSchema);
} catch (error) {
  console.error("❌ Failed to initialize UserInfo model:", error);
}

export default UserInfo;
