import { create } from 'zustand';
import {
  authApi,
  type AuthAnswer,
  type LoginInput,
  type RegisterInput,
  type User,
} from '../api/auth';

interface AuthState {
  user: User | null;
  /** false — ещё не знаем, вошёл ли человек. */
  ready: boolean;
  login: (data: LoginInput) => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
  restore: () => Promise<void>;
  logout: () => void;
}

export const useAuth = create<AuthState>((set) => {
  const enter = ({ user, token }: AuthAnswer) => {
    localStorage.setItem('token', token);
    set({ user });
  };

  return {
    user: null,
    ready: false,
    login: async (data) => enter(await authApi.login(data)),
    register: async (data) => enter(await authApi.register(data)),
    restore: async () => {
      try {
        if (localStorage.getItem('token')) set(await authApi.me());
      } catch {
        // Токен устарел: пусть человек войдёт заново.
        localStorage.removeItem('token');
      } finally {
        set({ ready: true });
      }
    },
    logout: () => {
      localStorage.removeItem('token');
      set({ user: null });
    },
  };
});
