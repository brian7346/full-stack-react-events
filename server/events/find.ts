import { events } from '../db';
import { HttpError } from '../http-error';

export async function findEvent(id: string) {
  // «abc» вместо номера — это тоже событие, которого нет.
  const event = await events.findOneBy({ id: Number(id) || 0 });
  if (!event) throw new HttpError(404, 'Такого события нет');
  return event;
}
