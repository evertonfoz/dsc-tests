import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    // jsdom: um navegador simulado, que roda sem tela.
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    // Endereço fictício: os testes não dependem do .env de quem os executa.
    env: { VITE_API_BASE_URL: 'http://api.teste.invalid' },
  },
})
