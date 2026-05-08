import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Loader } from '../components/Loader';
import Toast from '../components/Toast';

const CATEGORIES = ['All', 'Men', 'Women', 'Streetwear', 'Hoodies', 'Jackets', 'Sneakers', 'Accessories', 'Unisex'];
const STYLES = ['casual', 'sporty', 'edgy', 'luxury', 'formal'];
const OCCASIONS = ['daily', 'party', 'gym', 'date'];

export default function AIRecommenderPage() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const [form, setForm] = useState({ category: 'All', style: 'casual', occasion: 'daily', minPrice: '', maxPrice: '' });
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [toast, setToast] = useState(null);
  const [addingId, setAddingId] = useState(null);

  const handleChange = (key, val) => setForm({ ...form, [key]: val });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResults(null);
    try {
      const payload = {
        category: form.category,
        style: form.style,
        occasion: form.occasion,
      };
      if (form.minPrice) payload.minPrice = Number(form.minPrice);
      if (form.maxPrice) payload.maxPrice = Number(form.maxPrice);

      const { data } = await api.post('/ai/recommend', payload);
      setResults(data);
    } catch (err) {
      setToast({ message: err.response?.data?.message || 'AI service error', type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = async (productId) => {
    if (!user) { window.location.href = '/login'; return; }
    setAddingId(productId);
    const res = await addToCart(productId);
    setAddingId(null);
    if (res.success) setToast({ message: 'Added to cart!', type: 'success' });
    else setToast({ message: 'Failed to add', type: 'error' });
  };

  return (
    <div className="pt-16 min-h-screen">
      {toast && <Toast {...toast} onClose={() => setToast(null)} />}

      {/* Header */}
      <div className="border-b border-brand-gray-border bg-brand-gray relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-brand-red/5 to-transparent" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-2 h-2 bg-brand-red animate-pulse-slow" />
            <p className="text-xs tracking-widest uppercase font-mono text-brand-red">AI Powered</p>
          </div>
          <h1 className="font-display text-5xl md:text-7xl tracking-wider text-white">SMART STYLIST</h1>
          <p className="text-brand-muted text-base font-body mt-3 max-w-lg">
            Tell the AI your vibe and budget. Get 3–5 curated picks from our live inventory — no algorithms, just street intelligence.
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
        {/* Form */}
        <form onSubmit={handleSubmit} className="border border-brand-gray-border bg-brand-gray p-6 sm:p-8 mb-10">
          <p className="label mb-6">Configure Your Style Profile</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
            {/* Category */}
            <div>
              <label className="label block mb-3">Category</label>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button key={cat} type="button" onClick={() => handleChange('category', cat)}
                    className={`${form.category === cat ? 'tag-active' : 'tag hover:border-white hover:text-white'} transition-all cursor-pointer`}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Style */}
            <div>
              <label className="label block mb-3">Style Vibe</label>
              <div className="flex flex-wrap gap-2">
                {STYLES.map((s) => (
                  <button key={s} type="button" onClick={() => handleChange('style', s)}
                    className={`${form.style === s ? 'tag-active' : 'tag hover:border-white hover:text-white'} transition-all cursor-pointer capitalize`}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <label className="label block mb-3">Occasion</label>
              <div className="flex flex-wrap gap-2">
                {OCCASIONS.map((o) => (
                  <button key={o} type="button" onClick={() => handleChange('occasion', o)}
                    className={`${form.occasion === o ? 'tag-active' : 'tag hover:border-white hover:text-white'} transition-all cursor-pointer capitalize`}>
                    {o}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div>
              <label className="label block mb-3">Budget Range</label>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min $" value={form.minPrice}
                  onChange={(e) => handleChange('minPrice', e.target.value)}
                  className="input-dark w-28" min="0" />
                <span className="text-brand-muted font-mono">—</span>
                <input type="number" placeholder="Max $" value={form.maxPrice}
                  onChange={(e) => handleChange('maxPrice', e.target.value)}
                  className="input-dark w-28" min="0" />
              </div>
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full sm:w-auto flex items-center gap-2 justify-center disabled:opacity-50">
            {loading ? (
              <><Loader size="sm" /> Analyzing your vibe...</>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                Get AI Picks
              </>
            )}
          </button>
        </form>

        {/* Results */}
        {results && (
          <div className="animate-fade-in">
            {/* AI message */}
            <div className="border-l-2 border-brand-red pl-5 mb-8">
              <p className="text-[10px] tracking-widest uppercase font-mono text-brand-red mb-2">AI Stylist Says</p>
              <p className="text-brand-text text-sm font-body leading-relaxed">{results.message}</p>
              <p className="text-brand-muted text-xs font-mono mt-2">{results.totalFound} products scanned → {results.recommendations.length} curated for you</p>
            </div>

            {results.recommendations.length === 0 ? (
              <div className="text-center py-12">
                <p className="font-display text-3xl text-brand-gray-border tracking-wider mb-3">NO MATCHES</p>
                <p className="text-brand-muted text-sm font-mono">Try broadening your filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {results.recommendations.map((product, idx) => (
                  <div key={product._id} className="card group relative animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
                    {/* Rank badge */}
                    <div className="absolute top-3 left-3 z-10 w-7 h-7 bg-brand-dark border border-brand-gray-border flex items-center justify-center">
                      <span className="font-mono text-xs text-brand-red font-medium">#{idx + 1}</span>
                    </div>

                    <Link to={`/product/${product._id}`} className="block">
                      <div className="aspect-[4/5] overflow-hidden bg-brand-gray-light">
                        <img src={product.image} alt={product.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=600'; }} />
                      </div>
                    </Link>

                    <div className="p-4">
                      <p className="text-[10px] tracking-widest uppercase text-brand-muted font-mono mb-1">{product.category}</p>
                      <Link to={`/product/${product._id}`}>
                        <h3 className="text-sm font-medium text-brand-text hover:text-white transition-colors line-clamp-1 mb-1">{product.title}</h3>
                      </Link>
                      <p className="text-xs text-brand-muted font-body line-clamp-2 mb-3">{product.description}</p>

                      <div className="flex items-center justify-between">
                        <span className="price text-base">${product.price.toFixed(2)}</span>
                        <button
                          onClick={() => handleAdd(product._id)}
                          disabled={addingId === product._id}
                          className="text-[10px] tracking-widest uppercase font-mono border border-brand-gray-border text-brand-muted hover:border-brand-red hover:text-brand-red px-3 py-1.5 transition-all disabled:opacity-50"
                        >
                          {addingId === product._id ? '...' : '+ Cart'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-8 text-center">
              <button onClick={() => setResults(null)} className="text-xs tracking-widest uppercase font-mono text-brand-muted hover:text-white transition-colors">
                ← Refine Search
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
