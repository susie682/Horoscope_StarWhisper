// tests/userRoutes.test.js
import express from 'express';
import request from 'supertest';
import userRoutes from '../routes/UserRoutes.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(express.json());
app.use('/api/users', userRoutes);

beforeAll(async () => {
  await mongoose.connect(
    process.env.MONGODB_URI + process.env.MONGODB_DB_NAME + '?retryWrites=true&w=majority'
  );
  
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe('User Routes', () => {
  it('should return test message', async () => {
    const res = await request(app).get('/api/users/test');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('message', 'Route working!');
  });

  // 注册 & 登录测试逻辑基本同上，可复制 auth.test.js 的结构
});
