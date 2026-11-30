export const productSchema = {
  type: 'object',
  required: ['id', 'title', 'price', 'description', 'category', 'image'],
  properties: {
    id: { type: 'number' },
    title: { type: 'string', minLength: 1 },
    price: { type: 'number', minimum: 0 },
    description: { type: 'string' },
    category: { type: 'string', minLength: 1 },
    image: { type: 'string', minLength: 1 },
    rating: {
      type: 'object',
      properties: {
        rate: { type: 'number' },
        count: { type: 'number' },
      },
      required: ['rate', 'count'],
      additionalProperties: true,
    },
  },
  additionalProperties: true,
};
