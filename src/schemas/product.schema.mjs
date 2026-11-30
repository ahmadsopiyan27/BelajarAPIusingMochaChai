export const productSchema = {
  type: 'object',
  required: ['id', 'title', 'price', 'description', 'category'],
  properties: {
    id: { type: 'number' },
    title: { type: 'string', minLength: 1 },
    price: { type: 'number', minimum: 0 },
    description: { type: 'string' },
    category: { type: 'string', minLength: 1 },
    thumbnail: { type: 'string', minLength: 1 },
    rating: { type: 'number', minimum: 0 },
  },
  additionalProperties: true,
};
