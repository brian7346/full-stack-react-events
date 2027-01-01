import type { FastifyInstance } from 'fastify';
import { guard } from '../auth/guard';
import { participants } from '../db';
import { findEvent } from '../events/find';
import { HttpError } from '../http-error';

type WithId = { Params: { id: string } };

export async function participantRoutes(app: FastifyInstance) {
  app.addHook('preHandler', guard);

  app.post<WithId>('/events/:id/join', async (request, reply) => {
    const event = await findEvent(request.params.id);
    const userId = request.user.id;

    if (event.ownerId === userId) throw new HttpError(400, 'Это ваше событие');

    await participants.insert({ eventId: event.id, userId });
    return reply.code(201).send({ message: 'Вы участвуете' });
  });
}
