import bcrypt from 'bcryptjs';
import type { FastifyInstance } from 'fastify';
import { users } from '../db';
import type { User } from '../entities/User';
import { registerSchema } from './schemas';

// Что можно показать наружу. Хеша пароля здесь нет.
const toPublic = ({ id, email, name }: User) => ({ id, email, name });

export async function authRoutes(app: FastifyInstance) {
  app.post('/register', async (request, reply) => {
    const { email, name, password } = registerSchema.parse(request.body);

    const passwordHash = await bcrypt.hash(password, 8);
    const user = await users.save({ email, name, passwordHash });
    return reply.code(201).send({ user: toPublic(user) });
  });
}
