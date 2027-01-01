import { create } from 'zustand';
import { authApi, type LoginInput, type RegisterInput, type User } from '../api/auth';

interface AuthState {
  user: User | null;
  login: (data: LoginInput) => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
}

export const useAuth = create<AuthState>((set) => ({
  user: null,
  login: async (data) => {
    const { user } = await authApi.login(data);
    set({ user });
  },
  register: async (data) => {
    const { user } = await authApi.register(data);
    set({ user });
  },
}));
