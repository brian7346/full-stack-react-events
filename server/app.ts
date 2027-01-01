import Fastify from 'fastify';
import { db, users } from './db';

export async function createApp() {
  await db.initialize();

  const app = Fastify();

  app.get('/api/health', async () => {
    return { ok: true, users: await users.count() };
  });

  return app;
}
