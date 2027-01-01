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
    if (await participants.existsBy({ eventId: event.id, userId })) {
      throw new HttpError(409, 'Вы уже участвуете');
    }
    if ((await participants.countBy({ eventId: event.id })) >= event.capacity) {
      throw new HttpError(409, 'Свободных мест нет');
    }

    await participants.insert({ eventId: event.id, userId });
    return reply.code(201).send({ message: 'Вы участвуете' });
  });

  app.delete<WithId>('/events/:id/join', async (request, reply) => {
    const event = await findEvent(request.params.id);
    await participants.delete({ eventId: event.id, userId: request.user.id });
    return reply.code(204).send();
  });

  app.get('/me/events', async (request) => {
    const rows = await participants.find({
      where: { userId: request.user.id },
      relations: { event: true },
      order: { event: { startsAt: 'ASC' } },
    });
    return rows.map((row) => row.event);
  });
}
