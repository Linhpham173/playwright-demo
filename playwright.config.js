import { defineConfig } from '@playwright/test';

export default defineConfig({
  use: {
    headless: false,        // Hiển thị Chrome thật
    channel: 'chrome',      // Dùng Chrome sẵn trong máy
  },
});

