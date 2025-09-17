// controllers/profileController.js
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config(); // ✅ 加载 .env 配置文件

// ✅ 读取配置
const dbName = process.env.MONGODB_DB_NAME;
const collectionName = process.env.MONGO_COLLECTION_NAME;

/**
 * 保存 Horoscope Profile 到指定集合
 */
export const createProfile = async (req, res) => {
  const {
    email, // 这里可以根据需要添加 email 字段
    nickName,
    gender,
    dateOfBirth,
    timeOfBirth,
    placeOfBirth,
    currentResidence,
    relationship = 'self', // ✅ 默认值设为 self
    timeZone
  } = req.body;

  try {
    const db = mongoose.connection.useDb(dbName);
    const collection = db.collection(collectionName);

    // 更新已存在的 email 对应用户，而不是重复插入
    const result = await collection.updateOne(
      { email }, //  以 email 为唯一标识
      {
        $set: {
          nickName,
          gender,
          dateOfBirth,
          timeOfBirth,
          placeOfBirth,
          currentResidence,
          timeZone,
          relationship,
          updatedAt: new Date()
        }
      },
      { upsert: true } //  不存在就插入，存在就更新
    );

    res.status(200).json({ message: 'Horoscope profile saved or updated successfully.' });
  } catch (error) {
    console.error('❌ Error saving profile:', error);
    res.status(500).json({ message: 'Server error saving profile.' });
  }
};

/**
 * 根据 email 获取 Horoscope Profile
 */
export const getProfile = async (req, res) => {
  const email = req.params.email;

  try {
    const db = mongoose.connection.useDb(dbName);
    const collection = db.collection(collectionName);

    const profile = await collection.findOne({ email });

    if (!profile || !profile.nickName || !profile.dateOfBirth || !profile.placeOfBirth) {
      return res.status(404).json({ message: 'Profile not found.' });
    }

    res.status(200).json(profile);
  } catch (error) {
    console.error('❌ Error fetching profile:', error);
    res.status(500).json({ message: 'Server error fetching profile.' });
  }
};

/**
 * 更新 Horoscope Profile
 */
export const updateProfile = async (req, res) => {
  const email = req.params.email;
  const { 
    nickName, 
    gender,
    dateOfBirth, 
    timeOfBirth, 
    placeOfBirth, 
    currentResidence,
    relationship = 'self', // ✅ 默认值设为 self 
    timeZone } = req.body;

  try {
    const db = mongoose.connection.useDb(dbName);
    const collection = db.collection(collectionName);

    const result = await collection.updateOne(
      { email },
      {
        $set: {
          nickName,
          gender,
          dateOfBirth,
          timeOfBirth,
          placeOfBirth,
          currentResidence,
          timeZone,
          relationship,
          updatedAt: new Date()
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ message: 'User not found for update.' });
    }

    res.status(200).json({ message: 'Horoscope profile updated successfully.' });
  } catch (error) {
    console.error('❌ Error updating profile:', error);
    res.status(500).json({ message: 'Server error updating profile.' });
  }
};
