import { APIRequestContext } from '@playwright/test';

export class AuthorsApi {
  private readonly path = '/api/v1/Authors';

  constructor(private readonly request: APIRequestContext) {}

  getAll() {
    return this.request.get(this.path);
  }

  getById(id: number | string) {
    return this.request.get(`${this.path}/${id}`);
  }

  create(data: object) {
    return this.request.post(this.path, { data });
  }

  update(id: number | string, data: object) {
    return this.request.put(`${this.path}/${id}`, { data });
  }

  delete(id: number | string) {
    return this.request.delete(`${this.path}/${id}`);
  }
}
