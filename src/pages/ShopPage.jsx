import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../utils/api';
import ProductCard from '../components/ProductCard';
import { PageLoader } from '../components/Loader';

const CATEGORIES = ['All', 'Men', 'Women', 'Streetwear', 'Hoodies', 'Jackets', 'Sneakers', 'Accessories', 'Unisex'];
const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low → High' },
  { value: 'price_desc', label: 'Price: High → Low' },
  { value: 'rating', label: 'Top Rated' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterOpen, setFilterOpen] = useState(false);

  const category = searchParams.get('category') || 'All';
  const sort = searchParams.get('sort') || 'newest';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (sort) params.set('sort', sort);
      if (minPrice) params.set('minPrice', minPrice);
      if (maxPrice) params.set('maxPrice', maxPrice);
      if (search) params.set('search', search);
      const { data } = await api.get(`/products?${params}`);
      setProducts(data);
    } catch {
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [category, sort, minPrice, maxPrice, search]);

  useEffect(() => {
    const t = setTimeout(fetchProducts, 300);
    return () => clearTimeout(t);
  }, [fetchProducts]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (value && value !== 'All') next.set(key, value);
    else next.delete(key);
    setSearchParams(next);
  };

  return (
    <div className="pt-16 min-h-screen">
      {/* Header */}
      <div className="border-b border-brand-gray-border bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-5xl md:text-7xl tracking-wider text-white">SHOP</h1>
          <p className="text-brand-muted text-sm font-mono mt-2 tracking-wide">
            {loading ? '...' : `${products.length} pieces found`}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Top bar: search + sort + filter toggle */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-dark pl-10"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setParam('sort', e.target.value)}
            className="input-dark w-auto min-w-[180px]"
          >
            {SORT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="btn-outline flex items-center gap-2 sm:hidden"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" />
            </svg>
            Filter
          </button>
        </div>

        {/* Category tabs */}
        <div className="flex gap-2 flex-wrap mb-6">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setParam('category', cat)}
              className={`${category === cat ? 'tag-active' : 'tag hover:border-white hover:text-white'} transition-all cursor-pointer`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Price filter — collapsible on mobile, always visible on desktop */}
        <div className={`${filterOpen ? 'flex' : 'hidden'} sm:flex flex-wrap items-center gap-4 mb-8 p-4 border border-brand-gray-border bg-brand-gray`}>
          <p className="label">Price Range</p>
          <div className="flex items-center gap-2">
            <input
              type="number"
              placeholder="Min $"
              value={minPrice}
              onChange={(e) => setParam('minPrice', e.target.value)}
              className="input-dark w-24 text-sm"
              min="0"
            />
            <span className="text-brand-muted font-mono">—</span>
            <input
              type="number"
              placeholder="Max $"
              value={maxPrice}
              onChange={(e) => setParam('maxPrice', e.target.value)}
              className="input-dark w-24 text-sm"
              min="0"
            />
          </div>
          {(minPrice || maxPrice || category !== 'All' || search) && (
            <button
              onClick={() => { setSearchParams({}); setSearch(''); }}
              className="text-xs tracking-widest uppercase text-brand-red font-mono hover:text-red-400 transition-colors"
            >
              Clear All
            </button>
          )}
        </div>

        {/* Products grid */}
        {loading ? (
          <PageLoader />
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-display text-4xl text-brand-gray-border tracking-wider mb-4">NO DROPS FOUND</p>
            <p className="text-brand-muted text-sm font-mono">Try different filters or search terms</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 animate-fade-in">
            {products.map((p) => <ProductCard key={p._id} product={p} />)}
          </div>
        )}
      </div>
    </div>
  );
}
