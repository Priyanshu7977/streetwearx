import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import api from '../utils/api';

const STEPS = ['Shipping', 'Payment', 'Review'];

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const [shipping, setShipping] = useState({ street: '', city: '', state: '', zip: '', country: 'US' });
  const [payment, setPayment] = useState({ method: 'Card', cardNum: '', expiry: '', cvv: '' });

  const shippingFee = cartTotal >= 100 ? 0 : 9.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shippingFee + tax;

  const handleShipping = (e) => setShipping({ ...shipping, [e.target.name]: e.target.value });
  const handlePayment = (e) => setPayment({ ...payment, [e.target.name]: e.target.value });

  const validateShipping = () => {
    if (!shipping.street || !shipping.city || !shipping.state || !shipping.zip) {
      setError('Please fill all shipping fields'); return false;
    }
    return true;
  };

  const validatePayment = () => {
    if (payment.method === 'Card' && (!payment.cardNum || !payment.expiry || !payment.cvv)) {
      setError('Please fill all payment fields'); return false;
    }
    return true;
  };

  const nextStep = () => {
    setError('');
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    setStep(step + 1);
  };

  const placeOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/orders', {
        shippingAddress: shipping,
        paymentMethod: payment.method,
      });
      setOrder(data.order);
      setStep(3); // success
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
    } finally {
      setLoading(false);
    }
  };

  // Success screen
  if (step === 3 && order) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <div className="w-16 h-16 bg-green-500/20 border border-green-500 flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h1 className="font-display text-4xl tracking-wider text-white mb-3">ORDER PLACED</h1>
          <p className="text-brand-muted font-mono text-sm mb-2">Order #{order._id?.slice(-8).toUpperCase()}</p>
          <p className="text-brand-muted text-sm mb-8">
            Your items will ship to {shipping.city}, {shipping.state}. Check your order history for updates.
          </p>
          <p className="text-2xl font-mono text-brand-red mb-10">${total.toFixed(2)} charged</p>
          <div className="flex gap-3 justify-center">
            <Link to="/orders" className="btn-primary">View Orders</Link>
            <Link to="/shop" className="btn-outline">Keep Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="pt-16 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="font-display text-4xl text-brand-gray-border tracking-wider mb-4">NOTHING TO CHECKOUT</p>
          <Link to="/shop" className="btn-primary">Go Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-16 min-h-screen">
      <div className="border-b border-brand-gray-border bg-brand-gray">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="font-display text-4xl tracking-wider text-white mb-4">CHECKOUT</h1>
          {/* Step indicator */}
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => (
              <React.Fragment key={s}>
                <div className={`flex items-center gap-2 ${i <= step ? 'text-white' : 'text-brand-muted'}`}>
                  <div className={`w-6 h-6 flex items-center justify-center text-[10px] font-mono border ${i < step ? 'bg-brand-red border-brand-red' : i === step ? 'border-white' : 'border-brand-gray-border'}`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className="text-xs tracking-widest uppercase font-mono">{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`flex-1 h-px mx-3 ${i < step ? 'bg-brand-red' : 'bg-brand-gray-border'}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {error && (
              <div className="border border-brand-red/50 bg-brand-red/10 p-3 mb-6">
                <p className="text-brand-red text-xs font-mono">{error}</p>
              </div>
            )}

            {/* Step 0: Shipping */}
            {step === 0 && (
              <div className="border border-brand-gray-border bg-brand-gray p-6">
                <p className="label mb-6">Shipping Address</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="label block mb-2">Street Address</label>
                    <input name="street" value={shipping.street} onChange={handleShipping} placeholder="123 Street Ave" className="input-dark" />
                  </div>
                  <div>
                    <label className="label block mb-2">City</label>
                    <input name="city" value={shipping.city} onChange={handleShipping} placeholder="New York" className="input-dark" />
                  </div>
                  <div>
                    <label className="label block mb-2">State</label>
                    <input name="state" value={shipping.state} onChange={handleShipping} placeholder="NY" className="input-dark" />
                  </div>
                  <div>
                    <label className="label block mb-2">ZIP Code</label>
                    <input name="zip" value={shipping.zip} onChange={handleShipping} placeholder="10001" className="input-dark" />
                  </div>
                  <div>
                    <label className="label block mb-2">Country</label>
                    <input name="country" value={shipping.country} onChange={handleShipping} placeholder="US" className="input-dark" />
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div className="border border-brand-gray-border bg-brand-gray p-6">
                <p className="label mb-6">Payment Method</p>
                <div className="flex gap-3 mb-6">
                  {['Card', 'COD'].map((m) => (
                    <button key={m} onClick={() => setPayment({ ...payment, method: m })}
                      className={`flex-1 py-3 text-xs tracking-widest uppercase font-mono border transition-colors ${payment.method === m ? 'border-brand-red text-brand-red' : 'border-brand-gray-border text-brand-muted hover:border-white'}`}>
                      {m === 'COD' ? 'Cash on Delivery' : 'Credit/Debit Card'}
                    </button>
                  ))}
                </div>
                {payment.method === 'Card' && (
                  <div className="flex flex-col gap-4">
                    <div>
                      <label className="label block mb-2">Card Number</label>
                      <input name="cardNum" value={payment.cardNum} onChange={handlePayment} placeholder="4242 4242 4242 4242" className="input-dark" maxLength={19} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="label block mb-2">Expiry</label>
                        <input name="expiry" value={payment.expiry} onChange={handlePayment} placeholder="MM/YY" className="input-dark" maxLength={5} />
                      </div>
                      <div>
                        <label className="label block mb-2">CVV</label>
                        <input name="cvv" value={payment.cvv} onChange={handlePayment} placeholder="123" className="input-dark" maxLength={3} />
                      </div>
                    </div>
                  </div>
                )}
                {payment.method === 'COD' && (
                  <p className="text-brand-muted text-sm font-body">Pay when your order arrives at your door.</p>
                )}
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div className="border border-brand-gray-border bg-brand-gray p-6">
                <p className="label mb-4">Review Your Order</p>
                <div className="flex flex-col gap-3 mb-6">
                  {cart.map((item) => item.product && (
                    <div key={item._id} className="flex gap-3 items-center">
                      <img src={item.product.image} alt={item.product.title} className="w-12 h-14 object-cover bg-brand-gray-light" onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=100'; }} />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-brand-text font-medium truncate">{item.product.title}</p>
                        <p className="text-xs text-brand-muted font-mono">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-mono text-brand-red">${(item.product.price * item.quantity).toFixed(2)}</p>
                    </div>
                  ))}
                </div>
                <div className="border-t border-brand-gray-border pt-4 grid grid-cols-2 gap-2 text-xs font-mono text-brand-muted">
                  <span>Ship to:</span><span className="text-brand-text">{shipping.city}, {shipping.state} {shipping.zip}</span>
                  <span>Payment:</span><span className="text-brand-text">{payment.method}</span>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex gap-3 mt-6">
              {step > 0 && (
                <button onClick={() => setStep(step - 1)} className="btn-outline">
                  Back
                </button>
              )}
              {step < 2 ? (
                <button onClick={nextStep} className="btn-primary flex-1">Continue</button>
              ) : (
                <button onClick={placeOrder} disabled={loading} className="btn-primary flex-1 disabled:opacity-50">
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>
              )}
            </div>
          </div>

          {/* Summary sidebar */}
          <div>
            <div className="border border-brand-gray-border bg-brand-gray p-5 sticky top-20">
              <p className="label mb-4">Summary</p>
              <div className="flex flex-col gap-2 text-sm mb-4">
                <div className="flex justify-between"><span className="text-brand-muted">Subtotal</span><span className="font-mono">${cartTotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Shipping</span><span className="font-mono">{shippingFee === 0 ? <span className="text-green-500">Free</span> : `$${shippingFee.toFixed(2)}`}</span></div>
                <div className="flex justify-between"><span className="text-brand-muted">Tax</span><span className="font-mono">${tax.toFixed(2)}</span></div>
                <div className="border-t border-brand-gray-border pt-2 flex justify-between font-medium">
                  <span className="text-white">Total</span>
                  <span className="font-mono text-brand-red">${total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
