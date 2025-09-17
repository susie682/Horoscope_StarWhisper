import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import Horoscope from '../src/models/horoscope.js';
import UserProfile from '../src/models/userInfo.js';
import dotenv from 'dotenv';

dotenv.config();

describe('Horoscope Model Validation', () => {
  let mongoServer;
  let testUser;
  let testHoroscope;

  beforeAll(async () => {
    mongoServer = await MongoMemoryServer.create();
    await mongoose.connect(mongoServer.getUri(), {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });

    // Create test user data
    testUser = {
      email: 'test@example.com',
      nickName: 'Test User',
      dateOfBirth: '1990-01-01',
      timeOfBirth: '12:00',
      placeOfBirth: 'Test City',
      currentResidence: 'Test Country',
      timeZone: 'UTC+12'
    };

    // Create test horoscope data
    testHoroscope = {
      userId: new mongoose.Types.ObjectId(),
      zodiac: 'Aries',
      type: 'daily',
      dateKey: '2025-05-14',
      mood: ['Happy'],
      luckyNumber: '7',
      luckyColor: 'Red',
      luckyFood: 'Apple',
      doThings: ['Exercise'],
      dontThings: ['Procrastinate'],
      scores: { love: 80, wealth: 70, career: 90, health: 60 },
      wisdomSentence: {
        love: 'Love is key',
        wealth: 'Invest wisely',
        career: 'Work hard',
        health: 'Stay fit'
      },
      overall: ['Good fortune']
    };
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  afterEach(async () => {
    // Clear collections
    await Horoscope.deleteMany({});
    await UserProfile.deleteMany({});
  });

  describe('Horoscope Creation', () => {
    it('should create a horoscope with all required fields', async () => {
      const horoscope = await Horoscope.create(testHoroscope);
      expect(horoscope._id).toBeDefined();
      expect(horoscope.zodiac).toBe(testHoroscope.zodiac);
      expect(horoscope.type).toBe(testHoroscope.type);
      expect(horoscope.dateKey).toBe(testHoroscope.dateKey);
    });

    it('should throw validation error if required fields are missing', async () => {
      let error;
      try {
        await Horoscope.create({});
      } catch (e) {
        error = e;
      }

      expect(error).toBeInstanceOf(mongoose.Error.ValidationError);
      const requiredPaths = ['userId', 'zodiac', 'type', 'dateKey'];
      requiredPaths.forEach(path => {
        expect(error.errors[path]).toBeDefined();
      });
    });
  });

  describe('User Profile Creation', () => {
    it('should create a user profile with all required fields', async () => {
      const userProfile = await UserProfile.create(testUser);
      expect(userProfile._id).toBeDefined();
      expect(userProfile.email).toBe(testUser.email);
      expect(userProfile.nickName).toBe(testUser.nickName);
    });

    it('should throw validation error if required fields are missing', async () => {
      let error;
      try {
        await UserProfile.create({});
      } catch (e) {
        error = e;
      }

      expect(error).toBeInstanceOf(mongoose.Error.ValidationError);
    });
  });
});