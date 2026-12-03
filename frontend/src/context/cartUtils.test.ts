import { describe, expect, it } from 'vitest';
import { addItem, getItemCount, getShipping, getSubtotal, removeItem, updateItemQuantity } from './cartUtils';

const panel = { productId: 1, name: 'Panel', imgName: 'panel.png', unitPrice: 40 };

describe('cartUtils', () => {
  it('merges quantities when the same product is added twice', () => {
    const items = addItem(addItem([], panel, 2), panel, 3);
    expect(items).toHaveLength(1);
    expect(getItemCount(items)).toBe(5);
    expect(getSubtotal(items)).toBe(200);
  });

  it('removes an item when its quantity is reduced to zero', () => {
    const items = updateItemQuantity(addItem([], panel, 1), panel.productId, 0);
    expect(items).toEqual([]);
    expect(removeItem(addItem([], panel, 1), panel.productId)).toEqual([]);
  });

  it('charges shipping up to $100 and ships larger orders for free', () => {
    expect(getShipping(0)).toBe(0);
    expect(getShipping(100)).toBe(25);
    expect(getShipping(100.01)).toBe(0);
  });
});
