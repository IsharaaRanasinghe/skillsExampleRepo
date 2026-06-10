// Pricing helpers for the checkout cart.

/**
 * Apply a percentage discount to a price.
 *
 * @param {number} price       the original price, e.g. 100
 * @param {number} percentOff  the discount as a percentage, e.g. 20 for 20% off
 * @returns {number} the discounted price
 */
export function applyDiscount(price, percentOff) {
  // BUG: percentOff is a percentage (20 means 20%), but it's used as a raw
  // fraction here. applyDiscount(100, 20) returns 100 - 2000 = -1900 instead of 80.
  return price - price * percentOff;
}

/**
 * Total a cart of { price, qty } line items.
 *
 * @param {{price: number, qty: number}[]} items
 * @returns {number}
 */
export function cartTotal(items) {
  return items.reduce((sum, item) => sum + item.price * item.qty, 0);
}
