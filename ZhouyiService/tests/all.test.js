// __tests__/all.test.js
import request from 'supertest';
import app from '../app.js';
import { getBestPartnerElements } from '../services/calculate.js';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config();

// Increase timeouts for all tests
const TEST_TIMEOUT = 30000;
const TEST_DB_NAME = 'zhouyi_test';

describe('ZhouyiService API Tests', () => {
  // Connect to test database before all tests
  beforeAll(async () => {
    try {
      await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/zhouyi_test', {
        dbName: TEST_DB_NAME,
        serverSelectionTimeoutMS: TEST_TIMEOUT,
        connectTimeoutMS: TEST_TIMEOUT,
        socketTimeoutMS: TEST_TIMEOUT
      });
    } catch (error) {
      console.error('Database connection failed:', error);
    }
  }, TEST_TIMEOUT);

  // Disconnect after all tests
  afterAll(async () => {
    try {
      await mongoose.connection.close();
    } catch (error) {
      console.error('Failed to close database connection:', error);
    }
  }, TEST_TIMEOUT);

  // Clean up test data before each test
  beforeEach(async () => {
    try {
      await Promise.all([
        mongoose.connection.collection('UserInfo-Test').deleteMany({}),
        mongoose.connection.collection('Zhouyi_Info').deleteMany({})
      ]);
    } catch (error) {
      console.error('Failed to clean test data:', error);
    }
  }, TEST_TIMEOUT);

  // Mock data for testing
  const mockUser = {
    email: 'test@example.com',
    nickname: 'Test User'
  };

  // Generate a valid JWT token for testing
  const generateToken = (user) => {
    return jwt.sign(
      { email: user.email }, 
      process.env.JWT_SECRET || '7f9d6c3b8a1e2f5d4c0b3a9e8f7d6c5b', 
      { expiresIn: '1h' }
    );
  };

  describe('GET /api/profile/:email', () => {
    it('should return 401 if no token is provided', async () => {
      const response = await request(app)
        .get(`/api/profile/${mockUser.email}`);

      expect(response.status).toBe(401);
      expect(response.headers['content-type']).toMatch(/json/);
      expect(response.body.message).toBe('Missing Authorization header');
    }, TEST_TIMEOUT);

    it('should return 403 if email in token does not match params', async () => {
      const token = generateToken({ email: 'different@example.com' });
      const response = await request(app)
        .get(`/api/profile/${mockUser.email}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(403);
      expect(response.headers['content-type']).toMatch(/json/);
      expect(response.body.message).toBe('Unauthorized: email mismatch');
    }, TEST_TIMEOUT);

    it('should return 404 if user profile is not found', async () => {
      const token = generateToken(mockUser);
      const response = await request(app)
        .get(`/api/profile/${mockUser.email}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(404);
      expect(response.headers['content-type']).toMatch(/json/);
      expect(response.body.message).toBe('Profile not found');
    }, TEST_TIMEOUT);

    it('should return zhouyi info when everything is valid', async () => {
      const currentDate = new Date();
      const solarDate = currentDate.toISOString().split('T')[0]; // Format: YYYY-MM-DD
      const timeOfBirth = '12:00'; // Default to noon for testing

      // Create a test profile in the test database
      await mongoose.connection.collection('UserInfo-Test').insertOne({
        email: mockUser.email,
        nickName: mockUser.nickname,
        gender: 'male',
        dateOfBirth: solarDate,
        timeOfBirth: timeOfBirth,
        currentResidence: 'Test City',
        relationship: 'self',
        solar: solarDate,
        lunar: '2023-04-25', // This will be recalculated by the service
        zodiac: '兔',
        WuxingData: []
      });
      
      const token = generateToken(mockUser);
      const response = await request(app)
        .get(`/api/profile/${mockUser.email}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.headers['content-type']).toMatch(/json/);
      expect(Array.isArray(response.body)).toBe(true);
      
      if (response.body.length > 0) {
        const zhouyiInfo = response.body[0];
        expect(zhouyiInfo).toHaveProperty('email', mockUser.email);
        expect(zhouyiInfo).toHaveProperty('nickname');
        expect(zhouyiInfo).toHaveProperty('solar');
        expect(zhouyiInfo).toHaveProperty('lunar');
        expect(zhouyiInfo).toHaveProperty('zodiac');
        expect(zhouyiInfo).toHaveProperty('WuxingData');
      }
    }, TEST_TIMEOUT);
  });

  describe('服务层测试：getBestPartnerElements()', () => {
    it('传入完整结构应返回有效结果', async () => {
      const dummyWuxingData = [
        { element: 'Wood', count: 2, ratio: '25.0%' },
        { element: 'Fire', count: 3, ratio: '37.5%' },
        { element: 'Earth', count: 0, ratio: '0.0%' },
        { element: 'Metal', count: 0, ratio: '0.0%' },
        { element: 'Water', count: 3, ratio: '37.5%' },
      ];
      
      const result = await getBestPartnerElements(
        'Female',    // gender
        '甲子',       // tgDay
        '乙丑',       // gzDay
        dummyWuxingData,
        ['偏财'],       // shishenYear
        ['正官'],       // shishenMonth
        ['伤官'],       // shishenDay
        ['食神']        // shishenTime
      );

      expect(result).toBeDefined();
      expect(Array.isArray(result)).toBe(true);
      expect(result.length).toBeGreaterThan(0);
      expect(result.every(element => ['Wood', 'Fire', 'Earth', 'Metal', 'Water'].includes(element))).toBe(true);
    }, TEST_TIMEOUT);
  });
});
