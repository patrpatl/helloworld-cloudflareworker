// import { Hono } from 'hono';

// const app = new Hono();

// app.get('/', (c) => {
//   return c.text('Hello World!');
// });

// app.get('/calculate', (c) => {
//   return c.json({
//     result: 123 + 4567
//   });
// });

export default {
  async fetch(request, env, ctx) {
    // You can view your logs in the Observability dashboard
    console.info({ message: 'Hello World Worker received a request!' }); 
    return new Response('Hello World!');
  }
};

// export default app;