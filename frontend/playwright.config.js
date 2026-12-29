import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  workers: 1,
  retries: 0,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:5174',
    channel: 'chrome',
    headless: true,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'laptop-1366x768',
      use: { viewport: { width: 1366, height: 768 } },
    },
    {
      name: 'desktop-1920x1080',
      use: { viewport: { width: 1920, height: 1080 } },
    },
  ],
  webServer: [
    {
      command: 'node ../backend/src/server.js',
      url: 'http://127.0.0.1:4010/api/health',
      reuseExistingServer: false,
      timeout: 30_000,
      env: {
        ...process.env,
        DB_MODE: 'memory',
        PORT: '4010',
        NODE_ENV: 'development',
        CORS_ORIGIN: '*',
      },
    },
    {
      command: 'npx vite --host 127.0.0.1 --port 5174 --strictPort',
      url: 'http://127.0.0.1:5174',
      reuseExistingServer: false,
      timeout: 30_000,
      env: {
        ...process.env,
        VITE_BACKEND_URL: 'http://127.0.0.1:4010',
      },
    },
  ],
});
