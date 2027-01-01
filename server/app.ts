import Fastify from 'fastify';

export async function createApp() {
  const app = Fastify();

  app.get('/api/health', async () => {
    return { ok: true };
  });

  return app;
}
