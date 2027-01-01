import { Entity, ManyToOne, PrimaryColumn } from 'typeorm';
import { Event } from './Event';
import { User } from './User';

/** Одна строка — один человек идёт на одно событие. Пара не повторяется. */
@Entity('participants')
export class Participant {
  @PrimaryColumn({ type: 'int' })
  eventId!: number;

  @PrimaryColumn({ type: 'int' })
  userId!: number;

  @ManyToOne(() => Event, { onDelete: 'CASCADE' })
  event!: Event;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  user!: User;
}
