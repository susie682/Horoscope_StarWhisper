// app.js
import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import horoscopeRoutes from './routes/horoscopeRoutes.js'; // 加 .js 后缀是 ES module 所需

// 加载环境变量
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3005;

// ✅ 中间件配置
app.use(cors());
app.use(express.json());

// ✅ 路由配置
app.use('/api/horoscope', horoscopeRoutes);

// ✅ MongoDB 连接
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => {
  console.log('✅ MongoDB connected');
  app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
})
.catch((err) => {
  console.error('❌ MongoDB connection error:', err);
});
