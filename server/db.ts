import { DataSource } from 'typeorm';
import { PGliteDriver } from 'typeorm-pglite';
import { User } from './entities/User';

// PGlite — это PostgreSQL в виде пакета. Данные лежат в папке pgdata.
export const db = new DataSource({
  type: 'postgres',
  driver: new PGliteDriver({ dataDir: './pgdata' }).driver,
  entities: [User],
  synchronize: true,
});

export const users = db.getRepository(User);
