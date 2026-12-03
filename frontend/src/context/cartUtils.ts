export interface CartItem {
  productId: number;
  name: string;
  imgName: string;
  unitPrice: number;
  quantity: number;
}

export const CART_STORAGE_KEY = 'cart';
export const FREE_SHIPPING_THRESHOLD = 100;
export const SHIPPING_FEE = 25;

export function addItem(items: CartItem[], item: Omit<CartItem, 'quantity'>, quantity: number): CartItem[] {
  if (quantity <= 0) {
    return items;
  }
  const existing = items.find(i => i.productId === item.productId);
  if (existing) {
    return items.map(i => (i.productId === item.productId ? { ...i, quantity: i.quantity + quantity } : i));
  }
  return [...items, { ...item, quantity }];
}

export function updateItemQuantity(items: CartItem[], productId: number, quantity: number): CartItem[] {
  if (quantity <= 0) {
    return removeItem(items, productId);
  }
  return items.map(i => (i.productId === productId ? { ...i, quantity } : i));
}

export function removeItem(items: CartItem[], productId: number): CartItem[] {
  return items.filter(i => i.productId !== productId);
}

export function getItemCount(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.quantity, 0);
}

export function getSubtotal(items: CartItem[]): number {
  return items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0);
}

export function getShipping(subtotal: number): number {
  if (subtotal === 0 || subtotal > FREE_SHIPPING_THRESHOLD) {
    return 0;
  }
  return SHIPPING_FEE;
}

export function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}
