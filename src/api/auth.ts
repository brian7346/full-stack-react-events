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

export const authApi = {
  login: (data: LoginInput) => request<AuthAnswer>('/auth/login', 'POST', data),
};
