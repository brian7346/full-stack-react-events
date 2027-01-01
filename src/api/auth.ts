import { request } from './request';

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface AuthAnswer {
  user: User;
  token: string;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput extends LoginInput {
  name: string;
}

export const authApi = {
  login: (data: LoginInput) => request<AuthAnswer>('/auth/login', 'POST', data),
  register: (data: RegisterInput) => request<AuthAnswer>('/auth/register', 'POST', data),
  me: () => request<{ user: User }>('/auth/me'),
};
