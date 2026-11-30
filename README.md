# API Automation with Mocha, Chai, and Supertest

A maintainable REST API automation project covering positive, negative, and contract-validation scenarios against the public Fake Store API.

## What this project demonstrates

- Reusable API client abstraction with Supertest
- Positive and negative product scenarios
- JSON contract validation with AJV
- Environment-based configuration
- Mochawesome HTML and JSON reporting
- Automated execution and report artifacts through GitHub Actions

## Tech stack

- Node.js 22
- Mocha
- Chai
- Supertest
- AJV
- Mochawesome
- GitHub Actions

## Project structure

```text
.
├── .github/workflows/api-tests.yml
├── src
│   ├── api-client.mjs
│   ├── config.mjs
│   └── schemas/product.schema.mjs
├── tests/products.spec.mjs
├── .env.example
└── package.json
```

## Run locally

Requirements: Node.js 22 or newer. CI runs on Node.js 24 LTS.

```bash
npm ci
npm test
```

Generate an HTML report:

```bash
npm run test:report
```

The report is written to `reports/api-test-report.html`.

## Configuration

The default target is the public Fake Store API. To use another environment:

```bash
cp .env.example .env
```

Then update `API_BASE_URL` in `.env`.

## Notes

Fake Store API is a public test service. Its create endpoint simulates persistence, so this suite validates the returned contract and submitted payload rather than relying on data being stored permanently.
