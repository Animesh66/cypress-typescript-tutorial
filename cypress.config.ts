import { defineConfig } from 'cypress';

export default defineConfig({
  projectId: '1dkz3u',
  viewportWidth: 1280,
  viewportHeight: 800,
  testTimeout: 60000,
  retries: { runMode: 1, openMode: 0 },
  reporter: 'mochawesome',
  reporterOptions: { reportDir: 'reports', overwrite: false, html: false, json: true },
  expose: {
    apiUrl: 'http://localhost:3000/api',
  },
  component: {
    devServer: { framework: 'react', bundler: 'vite' },
    specPattern: 'src/**/*.cy.tsx',
  },
  e2e: {
    baseUrl: 'http://localhost:5173',
    setupNodeEvents(on, config) {
      on('task', {
        log(message: string) {
          console.log(message);
          return null;
        },
      });
      return config;
    },
  },
});
