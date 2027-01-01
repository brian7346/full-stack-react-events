import type { FastifyInstance } from 'fastify';

export async function authRoutes(app: FastifyInstance) {
  app.post('/register', async (request, reply) => {
    const { email, name } = request.body as { email: string; name: string };
    return reply.code(201).send({ user: { email, name } });
  });
}
