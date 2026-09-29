jest.mock('../../src/config/db', () => ({
  query: jest.fn(),
  withTransaction: jest.fn(),
}));
const bcrypt = require('bcryptjs');
const db = require('../../src/config/db');
const authService = require('../../src/services/auth.service');

describe('auth.service.login', () => {
  afterEach(() => jest.clearAllMocks());

  test('rejects an unknown email with a generic message', async () => {
    db.query.mockResolvedValueOnce([]);
    await expect(authService.login('nobody@hms.local', 'whatever')).rejects.toMatchObject({ status: 401 });
  });

  test('rejects a wrong password with the same generic message', async () => {
    const hash = await bcrypt.hash('correct-password', 4);
    db.query.mockResolvedValueOnce([{ id: 1, email: 'a@b.com', password_hash: hash, status: 'active', role: 'patient', profile_id: 1 }]);
    await expect(authService.login('a@b.com', 'wrong-password')).rejects.toMatchObject({ status: 401 });
  });

  test('returns a token and user for correct credentials', async () => {
    const hash = await bcrypt.hash('correct-password', 4);
    db.query.mockResolvedValueOnce([{ id: 1, name: 'A', email: 'a@b.com', password_hash: hash, status: 'active', role: 'patient', profile_id: 1 }]);
    const result = await authService.login('a@b.com', 'correct-password');
    expect(result.token).toEqual(expect.any(String));
    expect(result.user.role).toBe('patient');
  });

  test('blocks an inactive account even with the right password', async () => {
    const hash = await bcrypt.hash('correct-password', 4);
    db.query.mockResolvedValueOnce([{ id: 1, email: 'a@b.com', password_hash: hash, status: 'inactive', role: 'patient', profile_id: 1 }]);
    await expect(authService.login('a@b.com', 'correct-password')).rejects.toMatchObject({ status: 403 });
  });
});
