/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // https://mrson.space/elecal/ 아래에서 서비스한다 (worker/router.ts 참고)
  base: '/elecal/',
  build: {
    // dist/ 를 Worker 정적 자산 루트로 쓰므로, 결과물은 dist/elecal/ 에 둬야 /elecal/… 경로가 된다
    outDir: 'dist/elecal',
    emptyOutDir: true,
  },
  test: {
    include: ['src/**/*.test.ts', 'worker/**/*.test.ts'],
  },
});
