import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { productSpecs } from '../src/utils/productSpecs.js';
import { displayPrice } from '../src/utils/pricing.js';

test('Missing specifications never invent a weight, grade or certificate', () => {
  for (const data of [null, undefined, {}, { metal: ' ', cut: false, color: null }]) {
    assert.deepEqual(productSpecs(data), []);
  }
  assert.deepEqual(productSpecs({ metal: '950 Platinum', cut: 'Ideal', size: 7 }),
    [['Metal', '950 Platinum'], ['Diamond cut', 'Ideal'], ['Size', 7]]);
});

test('All saved catalog specifications and prices are represented accurately', () => {
  const { PRODUCTS } = JSON.parse(readFileSync(new URL('../src/data/products.json', import.meta.url)));
  for (const product of PRODUCTS) {
    const values = productSpecs(product.specs).map(([, value]) => value);
    for (const value of Object.values(product.specs || {})) {
      if (String(value ?? '').trim()) assert.ok(values.includes(value), product.sku);
    }
    if (product.price) assert.ok(displayPrice(product.price, 'INR'), product.sku);
    if (product.usdPrice) assert.ok(displayPrice(product.usdPrice, 'USD'), product.sku);
  }
});
