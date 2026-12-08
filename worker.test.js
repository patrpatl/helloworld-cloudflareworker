import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import worker from './worker.js';

describe('Worker routes', () => {
  it('serves the greeting at /', async () => {
    const response = await worker.fetch(new Request('https://example.com/'));

    assert.equal(response.status, 200);
    assert.equal(await response.text(), 'Hello World!');
  });

  it('returns the calculation as JSON', async () => {
    const response = await worker.fetch(new Request('https://example.com/calculate'));

    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { result: 4690 });
  });

  it('returns a JSON 404 for unknown routes', async () => {
    const response = await worker.fetch(new Request('https://example.com/missing'));

    assert.equal(response.status, 404);
    assert.deepEqual(await response.json(), { error: 'Not found' });
  });
});
