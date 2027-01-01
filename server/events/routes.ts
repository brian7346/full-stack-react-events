import type { FastifyInstance } from 'fastify';
import { guard } from '../auth/guard';
import { events } from '../db';
import { eventSchema } from './schemas';

export async function eventRoutes(app: FastifyInstance) {
  // Охрана на все маршруты этого файла.
  app.addHook('preHandler', guard);

  app.get('/', async () => {
    return events.find({ order: { startsAt: 'ASC' } });
  });

  app.post('/', async (request, reply) => {
    const data = eventSchema.parse(request.body);
    const event = await events.save({ ...data, ownerId: request.user.id });
    return reply.code(201).send(event);
  });
}
