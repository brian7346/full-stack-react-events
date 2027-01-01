import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // Собираем библиотеки сразу: иначе Vite прервётся на это, когда они понадобятся.
  optimizeDeps: {
    include: ['antd', 'dayjs', 'dayjs/locale/ru', 'react-router-dom', 'zustand'],
  },
});
