import request from 'supertest';
import { config } from './config.mjs';

const client = request(config.baseUrl);

export const productsApi = {
  getAll: () => client.get('/products').set('Accept', 'application/json'),
  getById: (id) => client.get(`/products/${id}`).set('Accept', 'application/json'),
  create: (payload) => client.post('/products/add').set('Content-Type', 'application/json').send(payload),
};
