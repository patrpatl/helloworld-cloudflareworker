import { Hono } from 'hono';

const app = new Hono();

app.get('/', (c) => {
  return c.text('Hello World!');
});

app.get('/calculate', (c) => {
  return c.json({
    result: 123 + 4567
  });
});

export default app;