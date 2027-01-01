import { DataSource } from 'typeorm';
import { PGliteDriver } from 'typeorm-pglite';
import { Event } from './entities/Event';
import { User } from './entities/User';

// PGlite — это PostgreSQL в виде пакета. Данные лежат в папке pgdata.
export const db = new DataSource({
  type: 'postgres',
  driver: new PGliteDriver({ dataDir: './pgdata' }).driver,
  entities: [User, Event],
  synchronize: true,
});

export const users = db.getRepository(User);
export const events = db.getRepository(Event);
