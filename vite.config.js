import { redirects } from './netlify-routes.js';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Netlify serves the site from the domain root, while GitHub Pages / Node serve
// from the /Razo_webpage/ subpath. Netlify sets NETLIFY=true during builds.
const rawBase =
  process.env.VITE_BASE_PATH ||
  '/';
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
  // Netlify uses the generated same-origin proxies, including admin cookies.
  ...(process.env.NETLIFY === 'true' && {
    define: { 'import.meta.env.VITE_API_BASE_URL': JSON.stringify('') },
  }),
  plugins: [react(), process.env.NETLIFY === 'true' && {
    name: 'razo-netlify-proxy',
    apply: 'build',
    generateBundle() {
      const source = redirects(process.env.BACKEND_ORIGIN || process.env.VITE_API_BASE_URL);
      this.emitFile({ type: 'asset', fileName: '_redirects', source });
    },
  }],
  server: {
    port: 3000,
    open: false,
    host: "127.0.0.1",
    proxy: proxyConfig,
  },
  preview: {
    port: 3000,
    host: "127.0.0.1",
    proxy: proxyConfig,
  },
});
