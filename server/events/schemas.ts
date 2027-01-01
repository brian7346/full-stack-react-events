import { z } from 'zod';

export const eventSchema = z.object({
  title: z.string().trim().min(1, 'Введите название'),
  description: z.string().trim().min(1, 'Добавьте описание'),
  address: z.string().trim().min(1, 'Укажите адрес'),
  // В JSON дат нет, приходит строка: coerce превращает её в Date.
  startsAt: z.coerce.date('Укажите дату и время'),
  capacity: z.number().int().positive('Нужно хотя бы одно место'),
});
