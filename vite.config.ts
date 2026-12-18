/// <reference types="vitest" />
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: '28 Moon Times',
        short_name: '28 Moon',
        display: 'standalone',
        background_color: '#0b1020',
        theme_color: '#0b1020',
        icons: [],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg}'],
        navigateFallbackDenylist: [/^\/moon(?:\/|$)/],
      },
    }),
  ],
  build: { rollupOptions: { input: ['index.html', 'moon/index.html'] } },
  test: { environment: 'node' },
});
