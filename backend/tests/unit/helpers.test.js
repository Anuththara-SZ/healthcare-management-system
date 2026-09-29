const { httpError, pick } = require('../../src/utils/helpers');

describe('helpers', () => {
  test('httpError sets status and message', () => {
    const e = httpError(404, 'Not found');
    expect(e.status).toBe(404);
    expect(e.message).toBe('Not found');
  });

  test('pick keeps only defined keys', () => {
    expect(pick({ a: 1, b: undefined, c: 3 }, ['a', 'b', 'c'])).toEqual({ a: 1, c: 3 });
  });
});
