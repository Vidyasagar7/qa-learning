// Practice API: https://jsonplaceholder.typicode.com
// Free fake REST API — no auth needed, safe to experiment

const BASE_URL = 'https://jsonplaceholder.typicode.com';

async function get(path: string) {
  const res = await fetch(`${BASE_URL}${path}`);
  return { status: res.status, body: await res.json() };
}

async function post(path: string, data: object) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return { status: res.status, body: await res.json() };
}

async function put(path: string, data: object) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return { status: res.status, body: await res.json() };
}

async function del(path: string) {
  const res = await fetch(`${BASE_URL}${path}`, { method: 'DELETE' });
  return { status: res.status };
}

// --- LESSON 1: GET — Fetch a resource ---
describe('GET /posts', () => {
  test('returns 200 and an array of posts', async () => {
    const { status, body } = await get('/posts');

    expect(status).toBe(200);
    expect(Array.isArray(body)).toBe(true);
    expect(body.length).toBeGreaterThan(0);
  });

  test('each post has required fields', async () => {
    const { body } = await get('/posts');
    const post = body[0];

    expect(post).toHaveProperty('id');
    expect(post).toHaveProperty('userId');
    expect(post).toHaveProperty('title');
    expect(post).toHaveProperty('body');
    expect(typeof post.id).toBe('number');
    expect(typeof post.title).toBe('string');
  });
});

// --- LESSON 2: GET — Fetch a single resource ---
describe('GET /posts/:id', () => {
  test('returns 200 and correct post for valid id', async () => {
    const { status, body } = await get('/posts/1');

    expect(status).toBe(200);
    expect(body.id).toBe(1);
    expect(body.title).toBeTruthy();
  });

  test('returns 404 for non-existent post', async () => {
    const { status } = await get('/posts/99999');

    expect(status).toBe(404);
  });
});

// --- LESSON 3: POST — Create a resource ---
describe('POST /posts', () => {
  test('creates a post and returns 201', async () => {
    const newPost = {
      title: 'Test Post Title',
      body: 'This is the post body content.',
      userId: 1,
    };

    const { status, body } = await post('/posts', newPost);

    expect(status).toBe(201);
    expect(body).toHaveProperty('id');
    expect(body.title).toBe(newPost.title);
    expect(body.userId).toBe(newPost.userId);
  });
});

// --- LESSON 4: PUT — Update a resource ---
describe('PUT /posts/:id', () => {
  test('updates a post and returns 200', async () => {
    const updatedPost = {
      id: 1,
      title: 'Updated Title',
      body: 'Updated body content.',
      userId: 1,
    };

    const { status, body } = await put('/posts/1', updatedPost);

    expect(status).toBe(200);
    expect(body.title).toBe('Updated Title');
  });
});

// --- LESSON 5: DELETE ---
describe('DELETE /posts/:id', () => {
  test('deletes a post and returns 200', async () => {
    const { status } = await del('/posts/1');

    expect(status).toBe(200);
  });
});

// --- LESSON 6: Response Time ---
describe('Performance', () => {
  test('GET /posts responds within 3 seconds', async () => {
    const start = Date.now();
    await get('/posts');
    const duration = Date.now() - start;

    expect(duration).toBeLessThan(3000);
  });
});

// --- EXERCISE: Try these yourself ---
// 1. GET /users — fetch all users, check schema
// 2. GET /posts/1/comments — fetch nested resource
// 3. GET /users?username=Bret — test query parameter filtering
// 4. POST /posts with missing title — what status do you get?
