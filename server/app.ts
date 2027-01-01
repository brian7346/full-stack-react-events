import Fastify from 'fastify';
import { ZodError } from 'zod';
import { authRoutes } from './auth/routes';
import { db, users } from './db';

export async function createApp() {
  await db.initialize();

  const app = Fastify();

  // Сюда попадает любая ошибка из маршрутов.
  app.setErrorHandler((error: Error & { statusCode?: number }, request, reply) => {
    if (error instanceof ZodError) {
      return reply.code(400).send({ message: error.issues[0].message });
    }
    if (error.statusCode && error.statusCode < 500) {
      return reply.code(error.statusCode).send({ message: error.message });
    }
    console.error(error);
    return reply.code(500).send({ message: 'Что-то пошло не так' });
  });

  app.get('/api/health', async () => {
    return { ok: true, users: await users.count() };
  });

  await app.register(authRoutes, { prefix: '/api/auth' });

  return app;
}
