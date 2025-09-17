// tests/auth.test.js
import request from 'supertest';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from '../test_app.js';
import User from '../models/User.js';

dotenv.config();

const testEmail = `testuser_${Date.now()}@example.com`;
const testPassword = 'test1234';

beforeAll(async () => {
  await mongoose.connect(`${process.env.MONGODB_URI}${process.env.MONGODB_DB_NAME}?retryWrites=true&w=majority`);
  await User.deleteMany({ email: /testuser/i });
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe('Auth Routes', () => {
  it('should register a new user (with password encryption)', async () => {
    const res = await request(app).post('/api/auth/signup').send({
      firstName: 'Test',
      lastName: 'User',
      email: testEmail,
      password: testPassword
    });

    const createdUser = await User.findOne({ email: testEmail });
    console.log('✅ 数据库存储加密密码:', createdUser.password);

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('email', testEmail);
    expect(createdUser.password).not.toBe(testPassword);
  });

  it('should login with correct credentials', async () => {
    // 等待用户写入数据库
    let user = null;
    for (let i = 0; i < 5; i++) {
      user = await User.findOne({ email: testEmail });
      if (user && user.password.startsWith('$2b$')) break;
      await new Promise(resolve => setTimeout(resolve, 300));
    }
    console.log('🕒 登录前确认密码:', user.password);

    const res = await request(app).post('/api/auth/login').send({
      email: testEmail,
      password: testPassword
    });

    console.log('✅ 登录 response:', res.body);
    expect(res.statusCode).toBe(200); // 成功登录
    expect(res.body).toHaveProperty('token');
  });
});
