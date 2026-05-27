# API Testing

API tests run faster and are more reliable than UI tests. Test your backend directly with HTTP requests.

## Setup

```bash
npm install
npm test
```

## Key Concepts

| Concept | Description |
|---------|-------------|
| **Endpoint** | URL that accepts requests (e.g., `GET /users/1`) |
| **HTTP Methods** | GET (read), POST (create), PUT/PATCH (update), DELETE |
| **Status Codes** | 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 404 Not Found, 500 Server Error |
| **Request Body** | JSON payload sent with POST/PUT/PATCH |
| **Response Body** | JSON returned by the server |
| **Headers** | Metadata: `Content-Type`, `Authorization`, etc. |

## What to Test in Every API

- [ ] Happy path — valid request returns correct data and status
- [ ] Missing required fields — returns 400
- [ ] Invalid data types — returns 400
- [ ] Unauthorized access — returns 401 without valid token
- [ ] Not found — returns 404 for non-existent resource
- [ ] Response schema — all expected fields present and correct types
- [ ] Performance — response time under acceptable threshold

## Practice API

Tests use [JSONPlaceholder](https://jsonplaceholder.typicode.com) — a free fake REST API.

## AI Tip

Paste an API schema or Swagger doc and ask:
> "Write a complete API test suite in TypeScript covering happy paths, error cases, and schema validation."
