// src/app.js
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { MongoClient } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

let questionsCollection;

/**
 * 初始化 MongoDB 连接
 * @param {string} [uri] 可选：自定义 URI，否则使用 process.env.MONGO_URI
 * @returns {Promise<MongoClient>}
 */
async function connectDB(uri) {
  // 优先用测试时传入的 uri，否则用 .env 中的 MONGO_URI
  const mongoUri = uri || process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('请提供 MONGO_URI 环境变量');
  }

  // 从 v4 开始不用再传 useNewUrlParser/useUnifiedTopology
  const client = new MongoClient(mongoUri);
  await client.connect();

  const dbName = process.env.DB_NAME || 'Test';
  const db = client.db(dbName);
  questionsCollection = db.collection('questions');
  console.log(`✅ MongoDB connected to database: ${dbName}`);

  return client;
}

// 根路由
app.get('/', (req, res) => {
  res.json({ message: '✅ MBTI Question API is running' });
});

// 获取所有题目
app.get('/questions', async (req, res) => {
  try {
    const qs = await questionsCollection
      .find({}, { projection: { _id: 0 } })
      .toArray();
    res.json({ questions: qs });
  } catch (err) {
    console.error('Error fetching questions:', err);
    res.status(500).json({ error: 'Failed to fetch questions' });
  }
});

// 只有直接 `node src/app.js` 时才会执行下面这段：
// 连接 DB 并启动 HTTP 服务
if (require.main === module) {
  connectDB()
    .then(client => {
      const PORT = process.env.PORT || 3003;
      app.listen(PORT, () => {
        console.log(`🚀 Server listening at http://localhost:${PORT}`);
      });
    })
    .catch(err => {
      console.error('❌ MongoDB connection failed:', err);
      process.exit(1);
    });
}

// 导出给测试脚本使用
module.exports = { app, connectDB };
