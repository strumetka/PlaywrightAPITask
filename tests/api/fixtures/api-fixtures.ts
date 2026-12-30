import { test as base, expect } from '@playwright/test';
import { BooksApi } from '../books/books-api';
import { AuthorsApi } from '../authors/authors-api';

type ApiFixtures = {
  booksApi: BooksApi;
  authorsApi: AuthorsApi;
};

export const test = base.extend<ApiFixtures>({
  booksApi: async ({ request }, use) => {
    await use(new BooksApi(request));
  },
  authorsApi: async ({ request }, use) => {
    await use(new AuthorsApi(request));
  },
});

export { expect };
