// __tests__/app.test.js
require('dotenv').config();    // 确保读到 .env 中的 DB_NAME
const request = require('supertest');
const { MongoMemoryServer } = require('mongodb-memory-server');
const { app, connectDB } = require('../src/app');

let mongoServer, client;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  client = await connectDB(uri);
});

afterAll(async () => {
  await client.close();
  await mongoServer.stop();
});

describe('MBTIService API', () => {
  it('GET / 返回运行状态', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ message: '✅ MBTI Question API is running' });
  });

  it('GET /questions 返回数组', async () => {
    // 先插一条示例数据，注意这里要指定同样的 DB 名
    const dbName = process.env.DB_NAME || 'Test';
    await client.db(dbName).collection('questions')
      .insertOne({ q: '示例?', a: ['是', '否'] });

    const res = await request(app).get('/questions');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.questions)).toBe(true);
    expect(res.body.questions.length).toBeGreaterThan(0);
  });
});
