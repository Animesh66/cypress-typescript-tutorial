import { defineConfig } from 'cypress';

export default defineConfig({
  viewportWidth: 1280,
  viewportHeight: 800,
  testTimeout: 60000,
  e2e: {
    baseUrl: 'http://localhost:5173',
  },
});
