import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Netlify serves the site from the domain root, while GitHub Pages / Node serve
// from the /Razo_webpage/ subpath. Netlify sets NETLIFY=true during builds.
const rawBase =
  process.env.VITE_BASE_PATH ||
  (process.env.NETLIFY === 'true' ? '/' : '/Razo_webpage/');
const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const backendTarget = process.env.VITE_BACKEND_URL || 'http://127.0.0.1:4000';

const proxyConfig = {
  '/api': {
    target: backendTarget,
    changeOrigin: true,
  },
  '/uploads': {
    target: backendTarget,
    changeOrigin: true,
  },
  ...(base !== '/'
    ? {
        [`${base}api`]: {
          target: backendTarget,
          changeOrigin: true,
        },
        [`${base}uploads`]: {
          target: backendTarget,
          changeOrigin: true,
        },
      }
    : {}),
};

export default defineConfig({
  base,
  plugins: [react()],
  server: {
    port: 3000,
    open: false,
    host: true,
    proxy: proxyConfig,
  },
  preview: {
    port: 3000,
    host: true,
    proxy: proxyConfig,
  },
});
