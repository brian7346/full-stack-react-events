// Точка входа. Сервер один на всё приложение: /api обрабатывает Fastify,
// остальное отдаёт Vite — страницу, код React и обновления на лету.
import { createServer as createVite } from 'vite';
import { createApp } from './app';

const PORT = Number(process.env.PORT) || 3000;

async function main() {
  const app = await createApp();

  const vite = await createVite({
    server: { middlewareMode: true, hmr: { server: app.server } },
    appType: 'spa',
  });

  app.setNotFoundHandler((request, reply) => {
    if (request.url.startsWith('/api')) {
      return reply.code(404).send({ message: 'Такого маршрута нет' });
    }
    reply.hijack();
    vite.middlewares(request.raw, reply.raw);
  });

  await app.listen({ port: PORT, host: '0.0.0.0' });
  console.log(`Приложение: http://localhost:${PORT}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
