import bcrypt from 'bcryptjs';
import type { FastifyInstance } from 'fastify';
import { users } from '../db';
import type { User } from '../entities/User';
import { HttpError } from '../http-error';
import { guard } from './guard';
import { loginSchema, registerSchema } from './schemas';

// Что можно показать наружу. Хеша пароля здесь нет.
const toPublic = ({ id, email, name }: User) => ({ id, email, name });

export async function authRoutes(app: FastifyInstance) {
  const answer = (user: User) => ({
    user: toPublic(user),
    token: app.jwt.sign({ id: user.id }, { expiresIn: '30d' }),
  });

  app.post('/register', async (request, reply) => {
    const { email, name, password } = registerSchema.parse(request.body);

    if (await users.findOneBy({ email })) {
      throw new HttpError(409, 'Эта почта уже занята');
    }

    const passwordHash = await bcrypt.hash(password, 8);
    const user = await users.save({ email, name, passwordHash });
    return reply.code(201).send(answer(user));
  });

  app.post('/login', async (request) => {
    const { email, password } = loginSchema.parse(request.body);

    const user = await users.findOneBy({ email });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new HttpError(401, 'Неверная почта или пароль');
    }
    return answer(user);
  });

  app.get('/me', { preHandler: guard }, async (request) => {
    const user = await users.findOneBy({ id: request.user.id });
    if (!user) throw new HttpError(401, 'Нужно войти');
    return { user: toPublic(user) };
  });
}
