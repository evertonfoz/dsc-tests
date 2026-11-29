import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    root: './',
    include: ['**/*.postgres.spec.ts'],
    // Os arquivos usam o mesmo banco e aplicam as migrations: um de cada vez.
    fileParallelism: false,
  },
});
