import { Link } from 'react-router-dom';
import { useCart } from '../../../context/CartContext';
import { FREE_SHIPPING_THRESHOLD } from '../../../context/cartUtils';
import { useTheme } from '../../../context/ThemeContext';

export default function Cart() {
  const { items, subtotal, shipping, total, updateQuantity, removeFromCart } = useCart();
  const { darkMode } = useTheme();

  const textColor = darkMode ? 'text-light' : 'text-gray-800';
  const mutedColor = darkMode ? 'text-gray-400' : 'text-gray-600';
  const panelColor = darkMode ? 'bg-gray-800' : 'bg-white';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-dark' : 'bg-gray-100'} pt-20 pb-16 px-4 transition-colors duration-300`}>
      <div className="max-w-7xl mx-auto flex flex-col space-y-6">
        <h1 className={`text-3xl font-bold ${textColor}`}>Shopping Cart</h1>

        {items.length === 0 ? (
          <div className={`${panelColor} rounded-lg shadow-lg p-8 text-center`}>
            <p className={`${mutedColor} mb-4`}>Your cart is empty.</p>
            <Link to="/products" className="bg-primary hover:bg-accent text-white px-4 py-2 rounded-lg transition-colors">
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-6">
            <div className={`${panelColor} rounded-lg shadow-lg overflow-x-auto flex-grow`}>
              <table className={`w-full text-center ${textColor}`}>
                <thead>
                  <tr className={`border-b ${borderColor}`}>
                    <th className="p-3">Product</th>
                    <th className="p-3">Unit Price</th>
                    <th className="p-3">Quantity</th>
                    <th className="p-3">Total</th>
                    <th className="p-3">Remove</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map(item => (
                    <tr key={item.productId} className={`border-b ${borderColor}`}>
                      <td className="p-3">
                        <div className="flex items-center gap-3 text-left">
                          <img src={`/${item.imgName}`} alt={item.name} className="h-16 w-16 object-contain" />
                          <span className="font-semibold">{item.name}</span>
                        </div>
                      </td>
                      <td className="p-3">${item.unitPrice.toFixed(2)}</td>
                      <td className="p-3">
                        <div className={`inline-flex items-center space-x-3 ${darkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-lg p-1`}>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
                            aria-label={`Decrease quantity of ${item.name} in cart`}
                          >
                            <span aria-hidden="true">-</span>
                          </button>
                          <span className="min-w-[2rem]" aria-label={`Quantity of ${item.name} in cart`}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="w-8 h-8 flex items-center justify-center hover:text-primary transition-colors"
                            aria-label={`Increase quantity of ${item.name} in cart`}
                          >
                            <span aria-hidden="true">+</span>
                          </button>
                        </div>
                      </td>
                      <td className="p-3 font-semibold">${(item.unitPrice * item.quantity).toFixed(2)}</td>
                      <td className="p-3">
                        <button
                          onClick={() => removeFromCart(item.productId)}
                          className="text-red-500 hover:text-red-700 transition-colors"
                          aria-label={`Remove ${item.name} from cart`}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className={`${panelColor} rounded-lg shadow-lg p-6 lg:w-80 h-fit ${textColor}`} aria-label="Order summary">
              <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
              <dl className="space-y-2">
                <div className="flex justify-between">
                  <dt>Subtotal</dt>
                  <dd data-testid="cart-subtotal">${subtotal.toFixed(2)}</dd>
                </div>
                <div className="flex justify-between">
                  <dt>Shipping</dt>
                  <dd data-testid="cart-shipping">{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</dd>
                </div>
                <div className={`flex justify-between font-bold border-t ${borderColor} pt-2`}>
                  <dt>Grand Total</dt>
                  <dd data-testid="cart-total">${total.toFixed(2)}</dd>
                </div>
              </dl>
              {shipping > 0 && (
                <p className={`text-sm ${mutedColor} mt-4`}>
                  Free shipping on orders over ${FREE_SHIPPING_THRESHOLD}.
                </p>
              )}
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
