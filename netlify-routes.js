export function redirects(origin) {
  const value = origin?.trim();
  if (!value || !/^https:\/\/[a-z0-9.-]+(:\d+)?\/?$/i.test(value)) {
    throw new Error('Set BACKEND_ORIGIN to the HTTPS origin of the deployed RAZO backend in Netlify.');
  }
  const target = new URL(value).origin;
  return [
    '/api/* ' + target + '/api/:splat 200!',
    '/uploads/* ' + target + '/uploads/:splat 200!',
    '/* /index.html 200',
    '',
  ].join('\n');
}
