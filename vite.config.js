import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'Pidilite GMRO Digital Catalogue',
        short_name: 'Pidilite MRO',
        description: 'Pidilite Asset Maintenance Program — GMRO Solutions',
        theme_color: '#0d3357',
        background_color: '#d7e2ee',
        display: 'standalone',
        orientation: 'landscape',
        start_url: '/',
      },
      workbox: {
        cleanupOutdatedCaches: true,
        skipWaiting: true,
        clientsClaim: true,
        globPatterns: ['**/*.{js,css,html,svg,webp,png,mp3,woff2}'],
        maximumFileSizeToCacheInBytes: 15 * 1024 * 1024,
        runtimeCaching: [
          {
            urlPattern: /\/videos\/.*\.webm$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'pidilite-videos-v1',
              rangeRequests: true,
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 30,
              },
              cacheableResponse: {
                statuses: [0, 200],
              },
            },
          },
        ],
      },
    }),
  ],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4173,
    allowedHosts: true,
  },
});
