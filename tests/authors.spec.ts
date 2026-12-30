import { test, expect } from './api/fixtures/api-fixtures';
import testData from './api/authors/data/test-data.json';

const { createCases, updateCases, invalidCases, lookupCases, existingId, invalidId } = testData;

const authorShape = {
  id: expect.any(Number),
  idBook: expect.any(Number),
  firstName: expect.any(String),
  lastName: expect.any(String),
};

test.describe('Authors API', () => {
  test('GET returns a non-empty list of authors', async ({ authorsApi }) => {
    const response = await authorsApi.getAll();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toEqual(expect.objectContaining(authorShape));
  });

  test('GET returns an author by ID', async ({ authorsApi }) => {
    const response = await authorsApi.getById(existingId);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(expect.objectContaining({ ...authorShape, id: existingId }));
  });

  for (const scenario of lookupCases) {
    test(`GET returns 404 for ${scenario.name}`, async ({ authorsApi }) => {
      const response = await authorsApi.getById(scenario.id);
      expect(response.status()).toBe(404);
      expect(await response.json()).toEqual(expect.objectContaining({ status: 404 }));
    });
  }

  for (const scenario of createCases) {
    test(`POST accepts ${scenario.name}`, async ({ authorsApi }) => {
      const response = await authorsApi.create(scenario.data);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(expect.objectContaining(scenario.data));
    });
  }

  for (const scenario of updateCases) {
    test(`PUT accepts ${scenario.name}`, async ({ authorsApi }) => {
      const response = await authorsApi.update(scenario.id, scenario.data);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(expect.objectContaining(scenario.data));
    });
  }

  test('DELETE accepts an author ID', async ({ authorsApi }) => {
    const response = await authorsApi.delete(existingId);
    expect(response.status()).toBe(200);
    expect(await response.text()).toBe('');
  });

  for (const method of ['GET', 'PUT', 'DELETE'] as const) {
    test(`${method} rejects a non-numeric ID`, async ({ authorsApi }) => {
      const response = method === 'GET'
        ? await authorsApi.getById(invalidId)
        : method === 'PUT'
          ? await authorsApi.update(invalidId, updateCases[0].data)
          : await authorsApi.delete(invalidId);
      expect(response.status()).toBe(400);
      expect(await response.json()).toEqual(expect.objectContaining({
        status: 400,
        errors: expect.objectContaining({ id: expect.any(Array) }),
      }));
    });
  }

  for (const scenario of invalidCases) {
    for (const method of ['POST', 'PUT'] as const) {
      test(`${method} rejects ${scenario.name}`, async ({ authorsApi }) => {
        const response = method === 'POST'
          ? await authorsApi.create(scenario.data)
          : await authorsApi.update(existingId, scenario.data);
        expect(response.status()).toBe(400);
        expect(await response.json()).toEqual(expect.objectContaining({
          status: 400,
          errors: expect.objectContaining({ [scenario.errorField]: expect.any(Array) }),
        }));
      });
    }
  }
});
