import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) => c.text('Hello World!'));

app.get('/calculate', (c) => c.json({ result: 123 + 4567 }));

app.notFound((c) => c.json({ error: 'Not found' }, 404));

export default app;
