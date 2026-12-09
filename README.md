# RAZO DIAMONDS — Frontend

React + Vite + Tailwind CSS storefront and Admin CMS UI for **RAZO DIAMONDS**.

## Local Development

```bash
npm install
cp .env.example .env
npm run dev
```

By default, `vite.config.js` proxies `/api/*` and `/uploads/*` requests to `http://127.0.0.1:4000` (configurable via `VITE_BACKEND_URL`).

## Production Build

```bash
npm run build
```

Outputs static assets to `dist/`.

## Deploying Frontend Separately (Netlify)

- **Base directory:** repo root (when pushed from this standalone `frontend/` repo)
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Environment variables:**
  - `VITE_BASE_PATH=/`
  - `VITE_API_BASE_URL=https://api.yourdomain.com` *(or configure the `/api/*` and `/uploads/*` proxy redirects in `netlify.toml`)*
