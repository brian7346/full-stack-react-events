import Fastify from 'fastify';
import { authRoutes } from './auth/routes';
import { db, users } from './db';

export async function createApp() {
  await db.initialize();

  const app = Fastify();

  app.get('/api/health', async () => {
    return { ok: true, users: await users.count() };
  });

  await app.register(authRoutes, { prefix: '/api/auth' });

  return app;
}
