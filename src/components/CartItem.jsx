import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { removeFromCart, updateQuantity } = useCart();
  const [removing, setRemoving] = useState(false);

  const product = item.product;
  if (!product) return null;

  const handleRemove = async () => {
    setRemoving(true);
    await removeFromCart(product._id);
    setRemoving(false);
  };

  const handleQty = async (delta) => {
    const newQty = (item.quantity || 1) + delta;
    if (newQty < 1) { handleRemove(); return; }
    await updateQuantity(product._id, newQty);
  };

  return (
    <div className={`flex gap-4 p-4 border border-brand-gray-border bg-brand-gray transition-opacity ${removing ? 'opacity-40' : ''}`}>
      <Link to={`/product/${product._id}`} className="shrink-0">
        <img
          src={product.image}
          alt={product.title}
          className="w-20 h-24 object-cover bg-brand-gray-light"
          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=200'; }}
        />
      </Link>

      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <p className="text-[10px] tracking-widest uppercase text-brand-muted font-mono">{product.category}</p>
          <Link to={`/product/${product._id}`} className="text-sm font-medium text-brand-text hover:text-white transition-colors line-clamp-2 mt-0.5">
            {product.title}
          </Link>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2">
            <button onClick={() => handleQty(-1)} className="w-7 h-7 border border-brand-gray-border text-brand-text hover:border-white hover:text-white transition-colors flex items-center justify-center text-sm">
              −
            </button>
            <span className="w-6 text-center text-sm font-mono text-white">{item.quantity || 1}</span>
            <button onClick={() => handleQty(1)} className="w-7 h-7 border border-brand-gray-border text-brand-text hover:border-white hover:text-white transition-colors flex items-center justify-center text-sm">
              +
            </button>
          </div>

          <div className="flex items-center gap-4">
            <span className="price text-sm">${(product.price * (item.quantity || 1)).toFixed(2)}</span>
            <button onClick={handleRemove} disabled={removing} className="text-brand-muted hover:text-brand-red transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
