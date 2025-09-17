const request = require('supertest');
const jwt = require('jsonwebtoken');
const app = require('../weather-service');

const JWT_SECRET = process.env.JWT_SECRET || 'test-secret';

const token = jwt.sign(
  {
    userId: 'testuser',
    email: 'test1@test.com' // 注意：要和你 3004 那个接口能查到的 email 匹配
  },
  JWT_SECRET,
  { expiresIn: '1h' }
);

describe('Weather API', () => {
  it('GET /user-weather should return weather info for a valid token', async () => {
    const res = await request(app)
      .get('/user-weather')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.description).toBeDefined();
    expect(res.body.lat).toBeDefined();
    expect(res.body.lon).toBeDefined();
    expect(res.body.location).toBeDefined();
  });

  it('GET /user-weather should fail with missing token', async () => {
    const res = await request(app).get('/user-weather');
    expect(res.statusCode).toBe(401);
  });
});