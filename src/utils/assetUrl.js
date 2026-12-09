/**
 * Resolve a public or uploaded asset path against Vite's configured base URL
 * (or VITE_API_BASE_URL for backend-hosted /uploads/ files when deployed separately).
 */
export function assetUrl(path) {
  if (!path || /^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }

  const rawApiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
  const normalizedPath = path.startsWith('/') ? path.slice(1) : path;

  if (rawApiBase && normalizedPath.startsWith('uploads/')) {
    const apiBase = rawApiBase.endsWith('/') ? rawApiBase : `${rawApiBase}/`;
    return `${apiBase}${normalizedPath}`;
  }

  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;

  if (normalizedBase !== '/' && normalizedPath.startsWith(normalizedBase.slice(1))) {
    return `/${normalizedPath}`;
  }

  return `${normalizedBase}${normalizedPath}`;
}
