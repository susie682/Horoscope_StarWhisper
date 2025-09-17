// tests/app.test.js
const request = require('supertest');
const app = require('../app');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'test-secret';
const testUserId = 'testuser';
const testToken = jwt.sign({ userId: testUserId, email: 'test@example.com' }, JWT_SECRET, { expiresIn: '1h' });

let testChatId = '';

describe('API Integration Tests', () => {
  it('POST /login should return a token', async () => {
    const res = await request(app).post('/login').send({ userId: testUserId });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it('POST /new-chat should create a new chat', async () => {
    const res = await request(app)
      .post('/new-chat')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ title: 'Test Chat' });
    expect(res.statusCode).toBe(200);
    expect(res.body.chatId).toBeDefined();
    testChatId = res.body.chatId;
  });

  it('POST /chat should return a reply', async () => {
    const res = await request(app)
      .post('/chat')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ message: 'Hello', chatId: testChatId, role: 'user' });
    expect(res.statusCode).toBe(200);
    expect(res.body.reply).toBeDefined();
  });

  it('GET /chat-list should return chat sessions', async () => {
    const res = await request(app)
      .get('/chat-list')
      .set('Authorization', `Bearer ${testToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.chats).toBeDefined();
  });

  it('GET /history/:chatId should return message history', async () => {
    const res = await request(app)
      .get(`/history/${testChatId}`)
      .set('Authorization', `Bearer ${testToken}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.messages).toBeInstanceOf(Array);
  });

  it('POST /rename-chat/:chatId should update chat title', async () => {
    const res = await request(app)
      .post(`/rename-chat/${testChatId}`)
      .set('Authorization', `Bearer ${testToken}`)
      .send({ title: 'Renamed Chat' });
    expect(res.statusCode).toBe(200);
  });

  it('POST /generate-horoscope-desc should return horoscope text', async () => {
    const res = await request(app)
      .post('/generate-horoscope-desc')
      .set('Authorization', `Bearer ${testToken}`)
      .send({ score: 80, topic: 'career' });
    expect(res.statusCode).toBe(200);
    expect(res.body.result).toBeDefined();
  });

  it('GET /test-flow should run successfully', async () => {
    const res = await request(app).get('/test-flow');
    expect(res.statusCode).toBe(200);
    expect(res.body.chatId).toBeDefined();
  });

  it('GET /test-history-chatlist should run successfully', async () => {
    const res = await request(app).get('/test-history-chatlist');
    expect(res.statusCode).toBe(200);
    expect(res.body.chatList).toBeDefined();
  });
});
