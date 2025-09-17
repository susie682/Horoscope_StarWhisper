const request = require('supertest');
const express = require('express');
const mongoose = require('mongoose');
const forumRoutes = require('../routes/forumRoutes');
const Thread = require('../models/Thread');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use('/', forumRoutes); // Assuming forumRoutes are mounted at root for testing

// Mock JWT for authenticated routes
const generateToken = (userId, nickName) => {
  return require('jsonwebtoken').sign({ userId, nickName }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

describe('Forum API', () => {
  let mongoServer;

  beforeAll(async () => {
    // In-memory MongoDB for testing
    const { MongoMemoryServer } = require('mongodb-memory-server');
    mongoServer = await MongoMemoryServer.create();
    const mongoUri = mongoServer.getUri();
    await mongoose.connect(mongoUri);
  });

  afterAll(async () => {
    await mongoose.disconnect();
    await mongoServer.stop();
  });

  beforeEach(async () => {
    // Clear the Thread collection before each test
    await Thread.deleteMany({});
  });

  describe('GET /threads', () => {
    it('should return an empty array when no threads exist', async () => {
      const res = await request(app).get('/threads');
      expect(res.statusCode).toEqual(200);
      expect(res.body).toEqual([]);
    });

    it('should return all threads', async () => {
      await Thread.create({ title: 'Test Thread 1', body: 'Body 1', author: 'Author 1' });
      await Thread.create({ title: 'Test Thread 2', body: 'Body 2', author: 'Author 2' });

      const res = await request(app).get('/threads');
      expect(res.statusCode).toEqual(200);
      expect(res.body.length).toBe(2);
      expect(res.body[0].title).toBe('Test Thread 2'); // Sorted by createdAt desc
      expect(res.body[1].title).toBe('Test Thread 1');
    });
  });

  describe('POST /threads', () => {
    it('should create a new thread with authentication', async () => {
      const token = generateToken('testUserId', 'TestUser');
      const newThreadData = { title: 'New Test Thread', body: 'This is the body.' };

      const res = await request(app)
        .post('/threads')
        .set('Authorization', `Bearer ${token}`)
        .send(newThreadData);

      expect(res.statusCode).toEqual(201);
      expect(res.body.title).toBe(newThreadData.title);
      expect(res.body.body).toBe(newThreadData.body);
      expect(res.body.author).toBe('TestUser'); // or whatever name is derived from the token
      expect(res.body.userId).toBe('testUserId');

      const threadInDb = await Thread.findById(res.body._id);
      expect(threadInDb).not.toBeNull();
      expect(threadInDb.title).toBe(newThreadData.title);
    });

    it('should return 400 if title or body is missing', async () => {
      const token = generateToken('testUserId', 'TestUser');
      const res1 = await request(app)
        .post('/threads')
        .set('Authorization', `Bearer ${token}`)
        .send({ title: 'Only Title' });
      expect(res1.statusCode).toEqual(400);

      const res2 = await request(app)
        .post('/threads')
        .set('Authorization', `Bearer ${token}`)
        .send({ body: 'Only Body' });
      expect(res2.statusCode).toEqual(400);
    });

    it('should create a thread as Anonymous if no token is provided', async () => {
        const newThreadData = { title: 'Anonymous Thread', body: 'This is an anonymous body.' };
  
        const res = await request(app)
          .post('/threads')
          .send(newThreadData);
  
        expect(res.statusCode).toEqual(201);
        expect(res.body.title).toBe(newThreadData.title);
        expect(res.body.author).toBe('Anonymous');
        expect(res.body.userId).toBeNull();
      });
  });

  describe('POST /threads/:id/comments', () => {
    it('should add a comment to an existing thread with authentication', async () => {
      const token = generateToken('commenterId', 'CommenterUser');
      const thread = await Thread.create({ title: 'Thread for Comment', body: 'Body', author: 'OriginalAuthor' });
      const commentData = { content: 'This is a new comment.' };

      const res = await request(app)
        .post(`/threads/${thread._id}/comments`)
        .set('Authorization', `Bearer ${token}`)
        .send(commentData);

      expect(res.statusCode).toEqual(201);
      expect(res.body.comments.length).toBe(1);
      expect(res.body.comments[0].content).toBe(commentData.content);
      expect(res.body.comments[0].author).toBe('CommenterUser');
      expect(res.body.comments[0].userId).toBe('commenterId');

      const threadInDb = await Thread.findById(thread._id);
      expect(threadInDb.comments.length).toBe(1);
      expect(threadInDb.comments[0].content).toBe(commentData.content);
    });

    it('should return 404 if thread not found', async () => {
        const token = generateToken('commenterId', 'CommenterUser');
        const nonExistentThreadId = new mongoose.Types.ObjectId();
        const commentData = { content: 'This is a new comment.' };
  
        const res = await request(app)
          .post(`/threads/${nonExistentThreadId}/comments`)
          .set('Authorization', `Bearer ${token}`)
          .send(commentData);
  
        expect(res.statusCode).toEqual(404);
      });

    it('should return 400 if comment content is missing', async () => {
        const token = generateToken('commenterId', 'CommenterUser');
        const thread = await Thread.create({ title: 'Thread for Comment', body: 'Body', author: 'OriginalAuthor' });
  
        const res = await request(app)
          .post(`/threads/${thread._id}/comments`)
          .set('Authorization', `Bearer ${token}`)
          .send({});
  
        expect(res.statusCode).toEqual(400);
      });

    it('should add a comment as Anonymous if no token is provided', async () => {
        const thread = await Thread.create({ title: 'Thread for Anonymous Comment', body: 'Body', author: 'OriginalAuthor' });
        const commentData = { content: 'This is an anonymous comment.' };
  
        const res = await request(app)
          .post(`/threads/${thread._id}/comments`)
          .send(commentData);
  
        expect(res.statusCode).toEqual(201);
        expect(res.body.comments.length).toBe(1);
        expect(res.body.comments[0].content).toBe(commentData.content);
        expect(res.body.comments[0].author).toBe('Anonymous');
        expect(res.body.comments[0].userId).toBeNull();
      });
  });
});
