// tests/profile.test.js
import request from 'supertest';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import app from '../test_app.js'; // 引入测试用的 Express 应用
import User from '../models/User.js';
import UserProfile from '../models/UserProfile.js';

dotenv.config();

const testEmail = `test_profile_${Date.now()}@example.com`;
const testPassword = 'test1234';
let token = '';

beforeAll(async () => {
  await mongoose.connect(`${process.env.MONGODB_URI}${process.env.MONGODB_DB_NAME}?retryWrites=true&w=majority`);

  await User.deleteOne({ email: testEmail });
  await UserProfile.deleteOne({ email: testEmail });

  await request(app).post('/api/auth/signup').send({
    firstName: 'Profile',
    lastName: 'Tester',
    email: testEmail,
    password: testPassword,
  });

  // 等待注册完成 + 密码加密完成
  let user = null;
  for (let i = 0; i < 5; i++) {
    user = await User.findOne({ email: testEmail });
    if (user && user.password.startsWith('$2b$')) break;
    await new Promise(resolve => setTimeout(resolve, 300));
  }

  const loginRes = await request(app).post('/api/auth/login').send({
    email: testEmail,
    password: testPassword,
  });

  token = loginRes.body.token;
  if (!token) {
    console.log('❌ login response:', loginRes.body);
    throw new Error('❌ 登录失败，未获取到 token');
  }
});

afterAll(async () => {
  await mongoose.disconnect();
});

describe('Profile Routes', () => {
  it('should fail to access profile without token', async () => {
    const res = await request(app).get(`/api/user_profile/${testEmail}`);
    expect([401, 403]).toContain(res.statusCode);
  });

  it('should create user profile with token', async () => {
    const res = await request(app)
      .post('/api/user_profile')
      .set('Authorization', `Bearer ${token}`)
      .send({
        email: testEmail,
        nickName: '测试用户',
        dateOfBirth: '1990-01-01',
        timeOfBirth: '12:00',
        placeOfBirth: 'Beijing, China',
        currentResidence: 'Auckland, NZ',
        timeZone: 'UTC+12',
      });

    expect([200, 201]).toContain(res.statusCode);
  });

  it('should fetch profile info with token', async () => {
    const res = await request(app)
      .get(`/api/user_profile/${testEmail}`)
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('nickName', '测试用户');
  });
});
