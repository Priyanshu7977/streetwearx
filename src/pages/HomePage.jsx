import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import { Loader } from '../components/Loader';

const CATEGORIES = ['Streetwear', 'Hoodies', 'Jackets', 'Sneakers', 'Accessories', 'Unisex'];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/products?featured=true')
      .then(({ data }) => setFeatured(data.slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center noise overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=1600"
            alt="hero"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-2xl">
            <p className="font-mono text-brand-red text-xs tracking-widest uppercase mb-6 animate-fade-in">
              — New Season Drop 2024
            </p>
            <h1 className="font-display text-6xl sm:text-8xl md:text-[120px] leading-none tracking-wider text-white mb-6 animate-slide-up glitch" data-text="WEAR THE STREET">
              WEAR THE STREET
            </h1>
            <p className="text-brand-muted text-lg font-body leading-relaxed mb-10 max-w-md animate-fade-in">
              Curated streetwear drops for those who live outside the algorithm. Authentic pieces, limited runs, no compromises.
            </p>
            <div className="flex flex-wrap gap-4 animate-fade-in">
              <Link to="/shop" className="btn-primary">
                Shop Now
              </Link>
              <Link to="/ai-stylist" className="btn-outline">
                AI Stylist
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <p className="text-[10px] tracking-widest uppercase text-brand-muted font-mono">Scroll</p>
          <svg className="w-4 h-4 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-y border-brand-gray-border bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-brand-gray-border">
            {[
              ['12K+', 'Pieces Dropped'],
              ['98%', 'Satisfaction'],
              ['50+', 'Global Cities'],
              ['∞', 'Street Cred'],
            ].map(([num, label]) => (
              <div key={label} className="py-8 px-6 text-center">
                <p className="font-display text-3xl text-white tracking-wider">{num}</p>
                <p className="text-xs tracking-widest uppercase text-brand-muted font-mono mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12">
          <h2 className="section-title">Categories</h2>
          <Link to="/shop" className="text-xs tracking-widest uppercase text-brand-muted hover:text-white transition-colors font-mono">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat}
              to={`/shop?category=${cat}`}
              className="group relative aspect-square overflow-hidden bg-brand-gray border border-brand-gray-border hover:border-brand-red transition-all duration-300"
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <p className="font-display text-xl tracking-wider text-white group-hover:text-brand-red transition-colors text-center px-2">{cat.toUpperCase()}</p>
              </div>
              <div className="absolute inset-0 bg-brand-red/0 group-hover:bg-brand-red/5 transition-colors" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-brand-gray border-y border-brand-gray-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-12">
            <h2 className="section-title">Featured Drops</h2>
            <Link to="/shop" className="text-xs tracking-widest uppercase text-brand-muted hover:text-white transition-colors font-mono">
              All Products →
            </Link>
          </div>
          {loading ? (
            <div className="flex justify-center py-20"><Loader size="lg" text="Loading drops..." /></div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {featured.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* AI Stylist Banner */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative border border-brand-gray-border bg-brand-gray overflow-hidden p-10 md:p-16">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="relative z-10 max-w-xl">
            <p className="font-mono text-brand-red text-xs tracking-widest uppercase mb-4">— Powered by AI</p>
            <h2 className="section-title text-4xl md:text-5xl mb-6">Smart Outfit Recommender</h2>
            <p className="text-brand-muted text-base leading-relaxed mb-8">
              Tell us your vibe, budget, and occasion. Our AI stylist curates 3–5 pieces from our catalog built just for your fit.
            </p>
            <Link to="/ai-stylist" className="btn-primary">
              Get Styled
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
