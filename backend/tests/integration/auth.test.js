jest.mock('../../src/config/db', () => ({
  pool: { pool: { _allConnections: [] } },
  query: jest.fn(),
  withTransaction: jest.fn(),
}));
const request = require('supertest');
const app = require('../../src/app');
const db = require('../../src/config/db');

describe('POST /api/auth/login', () => {
  afterEach(() => jest.clearAllMocks());

  test('rejects missing fields with 422', async () => {
    const res = await request(app).post('/api/auth/login').send({ email: 'not-an-email' });
    expect(res.status).toBe(422);
    expect(res.body.success).toBe(false);
  });

  test('rejects invalid credentials with 401', async () => {
    db.query.mockResolvedValueOnce([]);
    const res = await request(app).post('/api/auth/login').send({ email: 'nobody@hms.local', password: 'somepassword' });
    expect(res.status).toBe(401);
  });
});

describe('Protected route without a token', () => {
  test('GET /api/users returns 401', async () => {
    const res = await request(app).get('/api/users');
    expect(res.status).toBe(401);
  });
});
