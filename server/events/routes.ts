import type { FastifyInstance } from 'fastify';
import { guard } from '../auth/guard';
import { events } from '../db';
import { findEvent, findOwnEvent } from './find';
import { eventSchema } from './schemas';

type WithId = { Params: { id: string } };

export async function eventRoutes(app: FastifyInstance) {
  // Охрана на все маршруты этого файла.
  app.addHook('preHandler', guard);

  app.get('/', async () => {
    return events.find({ order: { startsAt: 'ASC' } });
  });

  app.get<WithId>('/:id', async (request) => {
    return findEvent(request.params.id);
  });

  app.post('/', async (request, reply) => {
    const data = eventSchema.parse(request.body);
    const event = await events.save({ ...data, ownerId: request.user.id });
    return reply.code(201).send(event);
  });

  app.patch<WithId>('/:id', async (request) => {
    const event = await findOwnEvent(request.params.id, request.user.id);
    const changes = eventSchema.partial().parse(request.body);
    return events.save({ ...event, ...changes });
  });

  app.delete<WithId>('/:id', async (request, reply) => {
    const event = await findOwnEvent(request.params.id, request.user.id);
    await events.delete(event.id);
    return reply.code(204).send();
  });
}
