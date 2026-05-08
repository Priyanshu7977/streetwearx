import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { Loader } from '../components/Loader';

export default function CartPage() {
  const { cart, cartTotal, cartLoading, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = cartTotal >= 100 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const orderTotal = cartTotal + shipping + tax;

  return (
    <div className="pt-16 min-h-screen">
      <div className="border-b border-brand-gray-border bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-5xl md:text-7xl tracking-wider text-white">YOUR BAG</h1>
          <p className="text-brand-muted text-sm font-mono mt-2">{cart.length} {cart.length === 1 ? 'item' : 'items'}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {cartLoading && cart.length === 0 ? (
          <div className="flex justify-center py-24"><Loader size="lg" /></div>
        ) : cart.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-5xl text-brand-gray-border tracking-wider mb-4">BAG IS EMPTY</p>
            <p className="text-brand-muted text-sm font-mono mb-10">Time to fill it with fire 🔥</p>
            <Link to="/shop" className="btn-primary">Browse Shop</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-4">
                <p className="label">Items</p>
                <button onClick={clearCart} className="text-xs tracking-widest uppercase text-brand-muted hover:text-brand-red transition-colors font-mono">
                  Clear All
                </button>
              </div>
              <div className="flex flex-col gap-3">
                {cart.map((item) => (
                  <CartItem key={item._id || item.product?._id} item={item} />
                ))}
              </div>
              <div className="mt-6">
                <Link to="/shop" className="text-xs tracking-widest uppercase text-brand-muted hover:text-white transition-colors font-mono">
                  ← Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <div className="border border-brand-gray-border bg-brand-gray p-6 sticky top-20">
                <p className="label mb-6">Order Summary</p>

                <div className="flex flex-col gap-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-muted font-body">Subtotal</span>
                    <span className="font-mono text-brand-text">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-muted font-body">Shipping</span>
                    <span className="font-mono text-brand-text">
                      {shipping === 0 ? <span className="text-green-500">Free</span> : `$${shipping.toFixed(2)}`}
                    </span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[10px] text-brand-muted font-mono">
                      Add ${(100 - cartTotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="flex justify-between text-sm">
                    <span className="text-brand-muted font-body">Tax (8%)</span>
                    <span className="font-mono text-brand-text">${tax.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-brand-gray-border pt-3 flex justify-between">
                    <span className="font-body font-semibold text-white text-sm">Total</span>
                    <span className="font-mono text-brand-red text-lg font-medium">${orderTotal.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="btn-primary w-full text-center"
                >
                  Checkout
                </button>

                <div className="mt-4 flex items-center justify-center gap-2">
                  <svg className="w-3 h-3 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                  <p className="text-[10px] text-brand-muted font-mono tracking-widest uppercase">Secure Checkout</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
