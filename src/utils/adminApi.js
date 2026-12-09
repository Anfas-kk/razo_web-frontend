const rawBase = import.meta.env.BASE_URL || '/';
const BASE = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
const rawApiBase = (import.meta.env.VITE_API_BASE_URL || '').trim();
const API_BASE = rawApiBase ? (rawApiBase.endsWith('/') ? rawApiBase : `${rawApiBase}/`) : BASE;

export function apiUrl(endpoint) {
  const clean = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint;
  return `${API_BASE}${clean}`;
}

function isHtmlPayload(contentType, text) {
  if ((contentType || '').toLowerCase().includes('text/html')) return true;
  const trimmed = (text || '').trimStart().toLowerCase();
  return trimmed.startsWith('<!doctype') || trimmed.startsWith('<html');
}

export async function apiRequest(endpoint, options = {}) {
  const { body, headers = {}, ...rest } = options;
  const isJsonBody = body && typeof body === 'object' && !(body instanceof FormData);

  const response = await fetch(apiUrl(endpoint), {
    credentials: 'include',
    ...rest,
    headers: {
      ...(isJsonBody ? { 'Content-Type': 'application/json' } : {}),
      ...headers,
    },
    body: isJsonBody ? JSON.stringify(body) : body,
  });

  const contentType = response.headers.get('content-type') || '';
  const text = await response.text();
  let data = null;

  if (isHtmlPayload(contentType, text)) {
    const err = new Error(
      'Admin backend API is not running on this host. Static hosts like Netlify cannot run the Node.js catalog server — run `npm start` locally or deploy the Node server and proxy `/api/*`.'
    );
    err.status = response.status;
    err.code = 'API_UNAVAILABLE';
    throw err;
  }

  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { message: text };
  }

  if (!response.ok) {
    const err = new Error(data?.error || data?.message || `Request failed (${response.status})`);
    err.status = response.status;
    err.data = data;
    throw err;
  }

  return data;
}

/**
 * Read a File as a Data URL for JSON-based local disk upload.
 */
export function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Failed to read image file.'));
    reader.readAsDataURL(file);
  });
}

export async function uploadImageFile(file, folder = 'products') {
  const dataUrl = await fileToDataUrl(file);
  return apiRequest('api/upload', {
    method: 'POST',
    body: {
      folder,
      filename: file.name,
      dataUrl,
    },
  });
}
