import { z } from 'zod';

export const registerSchema = z.object({
  email: z.string().trim().toLowerCase().pipe(z.email('Некорректная почта')),
  name: z.string().trim().min(2, 'Имя — от 2 символов'),
  password: z.string().min(8, 'Пароль — от 8 символов'),
});

export const loginSchema = z.object({
  email: z.string().trim().toLowerCase(),
  password: z.string(),
});
