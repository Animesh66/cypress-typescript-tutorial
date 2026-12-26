import { defineConfig } from 'cypress';

export default defineConfig({
  viewportWidth: 1280,
  viewportHeight: 800,
  testTimeout: 60000,
  expose: {
    apiUrl: 'http://localhost:3000/api',
  },
  e2e: {
    baseUrl: 'http://localhost:5173',
  },
});
