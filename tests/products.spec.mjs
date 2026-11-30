import Ajv from 'ajv';
import { expect } from 'chai';
import { productsApi } from '../src/api-client.mjs';
import { productSchema } from '../src/schemas/product.schema.mjs';

const ajv = new Ajv({ allErrors: true });
const validateProduct = ajv.compile(productSchema);

const newProduct = {
  title: 'QA Automation Handbook',
  price: 29.99,
  description: 'A test product created by the API automation suite.',
  category: 'books',
  image: 'https://example.com/qa-automation-handbook.jpg',
};

describe('Products API', function () {
  describe('GET /products', function () {
    it('returns a non-empty product collection', async function () {
      const response = await productsApi.getAll();

      expect(response.status).to.equal(200);
      expect(response.headers['content-type']).to.include('application/json');
      expect(response.body).to.be.an('array').that.is.not.empty;
    });

    it('matches the product response contract', async function () {
      const response = await productsApi.getAll();
      const isValid = validateProduct(response.body[0]);

      expect(response.status).to.equal(200);
      expect(isValid, JSON.stringify(validateProduct.errors)).to.equal(true);
    });
  });

  describe('GET /products/:id', function () {
    it('returns the requested product', async function () {
      const response = await productsApi.getById(1);

      expect(response.status).to.equal(200);
      expect(response.body.id).to.equal(1);
      expect(validateProduct(response.body), JSON.stringify(validateProduct.errors)).to.equal(true);
    });

    it('returns an empty response for an unknown product', async function () {
      const response = await productsApi.getById(999999);

      expect(response.status).to.equal(200);
      expect(response.text).to.equal('');
    });
  });

  describe('POST /products', function () {
    it('creates a product using the submitted payload', async function () {
      const response = await productsApi.create(newProduct);

      expect(response.status).to.equal(201);
      expect(response.body).to.include(newProduct);
      expect(response.body.id).to.be.a('number');
    });
  });
});
