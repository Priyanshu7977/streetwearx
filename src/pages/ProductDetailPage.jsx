import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from '../components/Loader';
import Toast from '../components/Toast';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    api.get(`/products/${id}`)
      .then(({ data }) => {
        setProduct(data);
        return api.get(`/products?category=${data.category}`);
      })
      .then(({ data }) => setRelated(data.filter((p) => p._id !== id).slice(0, 4)))
      .catch(() => navigate('/shop'))
      .finally(() => setLoading(false));
  }, [id, navigate]);

  const handleAdd = async () => {
    if (!user) { navigate('/login'); return; }
    setAdding(true);
    const res = await addToCart(product._id, quantity);
    setAdding(false);
    if (res.success) {
      setToast({ message: 'Added to cart!', type: 'success' });
    } else {
      setToast({ message: res.message || 'Failed to add', type: 'error' });
    }
  };

  if (loading) return <PageLoader />;
  if (!product) return null;

  return (
    <div className="pt-16 min-h-screen">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* Breadcrumb */}
      <div className="border-b border-brand-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center gap-2 text-xs font-mono text-brand-muted">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-white transition-colors">Shop</Link>
          <span>/</span>
          <Link to={`/shop?category=${product.category}`} className="hover:text-white transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-brand-text truncate max-w-[200px]">{product.title}</span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden bg-brand-gray">
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-full object-cover"
                onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800'; }}
              />
            </div>
            {product.featured && (
              <div className="absolute top-4 left-4 bg-brand-red text-white text-[10px] tracking-widest uppercase px-3 py-1.5 font-mono">
                Featured Drop
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col">
            <div className="mb-2">
              <span className="tag">{product.category}</span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl tracking-wider text-white mt-4 mb-2">{product.title.toUpperCase()}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className={`w-4 h-4 ${i < Math.floor(product.rating || 4) ? 'text-brand-orange' : 'text-brand-gray-border'}`} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-xs text-brand-muted font-mono">{product.rating} ({product.reviewCount} reviews)</span>
            </div>

            <div className="text-4xl font-mono font-medium text-brand-red mb-6">${product.price.toFixed(2)}</div>

            <p className="text-brand-muted text-base leading-relaxed mb-8">{product.description}</p>

            {/* Tags */}
            {product.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-8">
                {product.tags.map((tag) => (
                  <span key={tag} className="tag text-[10px]">#{tag}</span>
                ))}
              </div>
            )}

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <p className="label">Quantity</p>
              <div className="flex items-center gap-2">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-9 h-9 border border-brand-gray-border text-white hover:border-white transition-colors flex items-center justify-center">
                  −
                </button>
                <span className="w-10 text-center font-mono text-white text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="w-9 h-9 border border-brand-gray-border text-white hover:border-white transition-colors flex items-center justify-center">
                  +
                </button>
              </div>
            </div>

            {/* Stock */}
            <p className={`text-xs font-mono mb-6 ${product.stock > 10 ? 'text-green-500' : product.stock > 0 ? 'text-brand-orange' : 'text-brand-red'}`}>
              {product.stock > 10 ? `✓ In Stock (${product.stock} available)` : product.stock > 0 ? `⚠ Low Stock — ${product.stock} left` : '✕ Out of Stock'}
            </p>

            {/* CTA */}
            <div className="flex gap-3">
              <button
                onClick={handleAdd}
                disabled={adding || product.stock === 0}
                className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {adding ? 'Adding...' : product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <Link to="/cart" className="btn-outline">
                View Cart
              </Link>
            </div>

            {/* Info pills */}
            <div className="grid grid-cols-3 gap-3 mt-10 pt-10 border-t border-brand-gray-border">
              {[
                ['Free Shipping', 'on orders $100+'],
                ['Easy Returns', '30-day policy'],
                ['Authentic', '100% verified'],
              ].map(([title, sub]) => (
                <div key={title} className="text-center">
                  <p className="text-xs font-medium text-brand-text">{title}</p>
                  <p className="text-[10px] text-brand-muted mt-0.5 font-mono">{sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="section-title text-3xl mb-8">More from {product.category}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
