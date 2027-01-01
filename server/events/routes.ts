import type { FastifyInstance } from 'fastify';
import { guard } from '../auth/guard';
import { events } from '../db';

export async function eventRoutes(app: FastifyInstance) {
  // Охрана на все маршруты этого файла.
  app.addHook('preHandler', guard);

  app.get('/', async () => {
    return events.find({ order: { startsAt: 'ASC' } });
  });
}
