jest.mock('../../src/config/db', () => ({
  pool: { pool: { _allConnections: [] } },
  query: jest.fn().mockResolvedValue([{ 1: 1 }]),
  withTransaction: jest.fn(),
}));
const request = require('supertest');
const app = require('../../src/app');

describe('GET /api/health', () => {
  test('reports ok when the database responds', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

describe('GET /unknown-route', () => {
  test('returns a JSON 404', async () => {
    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
  });
});
