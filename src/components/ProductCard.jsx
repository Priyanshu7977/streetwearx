import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function ProductCard({ product }) {
  const { user } = useAuth();
  const { addToCart, cartLoading } = useCart();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { window.location.href = '/login'; return; }
    setAdding(true);
    const res = await addToCart(product._id);
    setAdding(false);
    if (res.success) {
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <Link to={`/product/${product._id}`} className="group block">
      <div className="card relative overflow-hidden transition-all duration-300 hover:border-brand-gray-border/80">
        {/* Image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-brand-gray-light">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600'; }}
          />
          {product.featured && (
            <span className="absolute top-3 left-3 bg-brand-red text-white text-[10px] tracking-widest uppercase px-2 py-1 font-mono">
              Featured
            </span>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          <button
            onClick={handleAdd}
            disabled={adding || cartLoading}
            className={`absolute bottom-4 left-4 right-4 py-2.5 text-xs tracking-widest uppercase font-body font-semibold
              transition-all duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
              ${added ? 'bg-green-600 text-white' : 'bg-white text-black hover:bg-brand-red hover:text-white'}
              disabled:opacity-50`}
          >
            {adding ? '...' : added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>

        {/* Info */}
        <div className="p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <p className="text-[10px] tracking-widest uppercase text-brand-muted font-mono mb-1">{product.category}</p>
              <h3 className="text-sm font-body font-medium text-brand-text truncate group-hover:text-white transition-colors">
                {product.title}
              </h3>
            </div>
            <p className="price text-sm shrink-0">${product.price.toFixed(2)}</p>
          </div>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-3 h-3 ${i < Math.floor(product.rating || 4) ? 'text-brand-orange' : 'text-brand-gray-border'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-[10px] text-brand-muted font-mono">({product.reviewCount || 0})</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
