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

## Cinematic storefront

The original scroll-driven canvas uses all 160 desktop and 160 mobile WebP frames.
It preloads the opening chapter and queues later chapters as the visitor scrolls.

The default production base is /. Set VITE_BASE_PATH before building for a subdirectory.
For a static host, rewrite /admin to /index.html or visit /#/admin.
The admin login, uploads and catalog sync require the separate existing server.
Without a server the storefront uses the bundled catalog. The bullion strip remains hidden.

Customer forms prepare an editable email for the catalog contact address. The visitor
must send it in an email app. There is no server-side storage or automatic booking.
Verify BRAND_INFO.email before launch.

## Release checks

1. Run npm ci, npm run build and npm run preview.
2. Test the scroll prompt, scroll in both directions, then open Collections.
3. Reload /#category-rings and /#product-solitaire-celestial.
4. Check the request text in both email previews. No email should be sent automatically.
5. On a staging backend, verify login, uploads and catalog updates across tabs.

## Lightweight image edition

All 320 frame positions are retained. Desktop playback uses 1920px-wide WebP
frames with 2560px chapter stops. Portrait playback uses 810px-wide frames
with 1080px stops. A display-time sRGB tone curve lifts midtones and preserves
the black and white endpoints. This is an SDR presentation, not PQ or HLG.
Keep the original archive for future re-encoding.
