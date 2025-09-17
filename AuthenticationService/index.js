// Load environment variables from .env file
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import userRoutes from './routes/UserRoutes.js';
import profileRoutes from './routes/ProfileRoutes.js'; // 引入个人资料路由
import authRoutes from './routes/Auth.js'; // 改为 import 风格


dotenv.config(); // 加载 .env 配置文件


// Initialize Express app
const app = express();
const port = process.env.PORT || 3000; // Default port

// Middleware
app.use(cors()); // Enable CORS
app.use(express.json()); // Parse JSON requests

// 构建完整MongoDB URI（带数据库名）
const baseUri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;
const fullUri = `${baseUri}${dbName}?retryWrites=true&w=majority`; // 最终连接 URI

// Routes
app.use('/api/users', userRoutes); // Use user routes
app.use('/api/user_profile', profileRoutes); // Use profile routes
app.use('/api/auth', authRoutes); // 登录相关接口


// Connect to MongoDB

mongoose.connect(fullUri)
  .then(() => {
    console.log(`✅ Connected to MongoDB database: ${dbName}`);
    app.listen(port, '0.0.0.0',() => {
      console.log(`🚀 Server running at http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('❌ Failed to connect to MongoDB:', err);
    process.exit(1);
  });