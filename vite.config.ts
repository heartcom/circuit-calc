/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 상대 경로로 빌드해 어떤 정적 호스팅 경로에서도 동작하게 함
  base: './',
  test: {
    include: ['src/**/*.test.ts'],
  },
});
