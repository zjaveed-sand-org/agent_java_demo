import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import { QueryClient, QueryClientProvider } from 'react-query';
import App from '../../../App';

vi.mock('axios');
vi.mock('../../Welcome', () => ({ default: () => null }));

const products = [
  { productId: 1, name: 'Cat Tracker', description: 'GPS', price: 30, imgName: 'a.png', sku: 'A', unit: 'pc', supplierId: 1 },
];

const renderApp = () =>
  render(
    <QueryClientProvider client={new QueryClient()}>
      <App />
    </QueryClientProvider>
  );

describe('shopping cart', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.mocked(axios.get).mockResolvedValue({ data: products });
    window.history.pushState({}, '', '/products');
  });

  afterEach(() => {
    cleanup();
  });

  it('adds products to the cart and shows them with totals on the cart page', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    renderApp();

    fireEvent.click(await screen.findByLabelText('Increase quantity of Cat Tracker'));
    fireEvent.click(screen.getByLabelText('Increase quantity of Cat Tracker'));
    fireEvent.click(screen.getByText('Add to Cart'));

    expect(alertSpy).not.toHaveBeenCalled();
    expect(screen.getByTestId('cart-count').textContent).toBe('2');

    fireEvent.click(screen.getByLabelText('Shopping cart with 2 items'));

    expect(await screen.findByRole('heading', { name: 'Shopping Cart' })).toBeTruthy();
    expect(screen.getByTestId('cart-subtotal').textContent).toBe('$60.00');
    expect(screen.getByTestId('cart-shipping').textContent).toBe('$25.00');
    expect(screen.getByTestId('cart-total').textContent).toBe('$85.00');

    fireEvent.click(screen.getByLabelText('Remove Cat Tracker from cart'));
    expect(screen.getByText('Your cart is empty.')).toBeTruthy();
    expect(screen.queryByTestId('cart-count')).toBeNull();
  });

  it('restores the cart from localStorage after a reload', () => {
    localStorage.setItem('cart', JSON.stringify([{ productId: 1, name: 'Cat Tracker', imgName: 'a.png', unitPrice: 30, quantity: 4 }]));
    window.history.pushState({}, '', '/cart');
    renderApp();

    expect(screen.getByTestId('cart-count').textContent).toBe('4');
    expect(screen.getByTestId('cart-total').textContent).toBe('$120.00');
    expect(screen.getByTestId('cart-shipping').textContent).toBe('Free');
  });
});
