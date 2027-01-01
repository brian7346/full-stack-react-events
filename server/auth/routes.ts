import type { FastifyInstance } from 'fastify';
import { registerSchema } from './schemas';

export async function authRoutes(app: FastifyInstance) {
  app.post('/register', async (request, reply) => {
    const { email, name } = registerSchema.parse(request.body);
    return reply.code(201).send({ user: { email, name } });
  });
}
