import { test } from 'node:test';
import assert from 'node:assert/strict';
import { applyDiscount, cartTotal } from '../src/discount.js';

// Happy-path coverage only. The percentage-discount edge case is intentionally
// untested here — that's the gap the bug hides in.
test('applyDiscount: 0% off returns the original price', () => {
  assert.equal(applyDiscount(100, 0), 100);
});

test('cartTotal: sums price * qty across line items', () => {
  assert.equal(cartTotal([{ price: 10, qty: 2 }, { price: 5, qty: 3 }]), 35);
});
