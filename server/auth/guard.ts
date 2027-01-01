import '@fastify/jwt';
import type { FastifyRequest } from 'fastify';
import { HttpError } from '../http-error';

// Что лежит внутри токена: отсюда TypeScript узнаёт тип request.user.
declare module '@fastify/jwt' {
  interface FastifyJWT {
    payload: { id: number };
    user: { id: number };
  }
}

/** Пускает дальше только с верным токеном. Кто пришёл — в request.user.id. */
export async function guard(request: FastifyRequest) {
  try {
    await request.jwtVerify();
  } catch {
    throw new HttpError(401, 'Нужно войти');
  }
}
