import { defineConfig } from 'cypress';

export default defineConfig({
  e2e: {
    baseUrl: (process.env.BASE_URL as string) || 'https://practicesoftwaretesting.com',
    env: {
      apiBaseUrl: process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com'
    },
    specPattern: 'cypress/e2e/**/*.cy.{ts,tsx,js,jsx}',
    supportFile: 'cypress/support/e2e.ts'
  }
});
