import { test, expect } from '../fixtures/api-fixtures';
import testData from './data/test-data.json';

const { createCases, updateCases, invalidCases, lookupCases, existingId, invalidId } = testData;

const bookShape = {
  id: expect.any(Number),
  title: expect.any(String),
  description: expect.any(String),
  pageCount: expect.any(Number),
  excerpt: expect.any(String),
  publishDate: expect.any(String),
};

test.describe('Books API', () => {
  test('GET returns a non-empty list of books', async ({ booksApi }) => {
    const response = await booksApi.getAll();
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
    expect(body[0]).toEqual(expect.objectContaining(bookShape));
  });

  test('GET returns a book by ID', async ({ booksApi }) => {
    const response = await booksApi.getById(existingId);
    expect(response.status()).toBe(200);
    expect(await response.json()).toEqual(expect.objectContaining({ ...bookShape, id: existingId }));
  });

  for (const scenario of lookupCases) {
    test(`GET returns 404 for ${scenario.name}`, async ({ booksApi }) => {
      const response = await booksApi.getById(scenario.id);
      expect(response.status()).toBe(404);
      expect(await response.json()).toEqual(expect.objectContaining({ status: 404 }));
    });
  }

  for (const scenario of createCases) {
    test(`POST accepts ${scenario.name}`, async ({ booksApi }) => {
      const response = await booksApi.create(scenario.data);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(expect.objectContaining(scenario.data));
    });
  }

  for (const scenario of updateCases) {
    test(`PUT accepts ${scenario.name}`, async ({ booksApi }) => {
      const response = await booksApi.update(scenario.id, scenario.data);
      expect(response.status()).toBe(200);
      expect(await response.json()).toEqual(expect.objectContaining(scenario.data));
    });
  }

  test('DELETE accepts a book ID', async ({ booksApi }) => {
    const response = await booksApi.delete(existingId);
    expect(response.status()).toBe(200);
    expect(await response.text()).toBe('');
  });

  for (const method of ['GET', 'PUT', 'DELETE'] as const) {
    test(`${method} rejects a non-numeric ID`, async ({ booksApi }) => {
      const response = method === 'GET'
        ? await booksApi.getById(invalidId)
        : method === 'PUT'
          ? await booksApi.update(invalidId, updateCases[0].data)
          : await booksApi.delete(invalidId);
      expect(response.status()).toBe(400);
      expect(await response.json()).toEqual(expect.objectContaining({
        status: 400,
        errors: expect.objectContaining({ id: expect.any(Array) }),
      }));
    });
  }

  for (const scenario of invalidCases) {
    for (const method of ['POST', 'PUT'] as const) {
      test(`${method} rejects ${scenario.name}`, async ({ booksApi }) => {
        const response = method === 'POST'
          ? await booksApi.create(scenario.data)
          : await booksApi.update(existingId, scenario.data);
        expect(response.status()).toBe(400);
        expect(await response.json()).toEqual(expect.objectContaining({
          status: 400,
          errors: expect.objectContaining({ [scenario.errorField]: expect.any(Array) }),
        }));
      });
    }
  }
});
