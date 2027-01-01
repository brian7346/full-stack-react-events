import { DataSource } from 'typeorm';
import { PGliteDriver } from 'typeorm-pglite';
import { Event } from './entities/Event';
import { Participant } from './entities/Participant';
import { User } from './entities/User';

// PGlite — это PostgreSQL в виде пакета. Данные лежат в папке pgdata.
export const db = new DataSource({
  type: 'postgres',
  driver: new PGliteDriver({ dataDir: './pgdata' }).driver,
  entities: [User, Event, Participant],
  synchronize: true,
});

export const users = db.getRepository(User);
export const events = db.getRepository(Event);
export const participants = db.getRepository(Participant);
