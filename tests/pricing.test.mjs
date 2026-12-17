import test from 'node:test';
import assert from 'node:assert/strict';
import { priceAmount, sortedProducts, displayPrice } from '../src/utils/pricing.js';

test('Sorting preserves decimals, places unknown values last and keeps featured order', () => {
  const items = [undefined, '100.50', 'Price on request', '101', '100.05', '0'].map(price => ({ price }));
  const order = mode => sortedProducts(items, mode).map(item => items.indexOf(item));
  assert.deepEqual(order('price-low'), [5, 4, 1, 3, 0, 2]);
  assert.deepEqual(order('price-high'), [3, 1, 4, 5, 0, 2]);
  assert.deepEqual(order('featured'), [0, 1, 2, 3, 4, 5]);
});

test('Prices accept grouped INR and USD amounts without falling back across currencies', () => {
  assert.equal(priceAmount('\u20b9 1,85,000.25'), 185000.25);
  assert.equal(displayPrice('USD 2,450.50', 'USD'), '$ 2,450.50');
  assert.equal(displayPrice('120000', 'INR'), '\u20b9 1,20,000');
  for (const invalid of ['INR 4', '-17', '12.999', '4,3', '', undefined]) {
    assert.equal(displayPrice(invalid, 'USD'), '');
  }
});
import { redirects } from '../netlify-routes.js';

test('Netlify proxy rules take precedence over SPA fallback and require an HTTPS backend', () => {
  assert.throws(() => redirects(''));
  assert.throws(() => redirects('http://localhost:4000'));
  assert.deepEqual(redirects('https://backend.example.invalid/').trim().split('\n'), [
    '/api/* https://backend.example.invalid/api/:splat 200!',
    '/uploads/* https://backend.example.invalid/uploads/:splat 200!',
    '/* /index.html 200',
  ]);
});
