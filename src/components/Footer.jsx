import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-brand-gray-border bg-brand-dark mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-brand-red flex items-center justify-center">
                <span className="font-display text-white text-xs">SX</span>
              </div>
              <span className="font-display text-lg tracking-widest text-white">STREETWEARX</span>
            </div>
            <p className="text-brand-muted text-sm leading-relaxed max-w-xs">
              Where the streets meet the runway. Authentic streetwear for the culture.
            </p>
          </div>
          <div>
            <p className="label mb-4">Navigate</p>
            <div className="flex flex-col gap-3">
              {[['/', 'Home'], ['/shop', 'Shop'], ['/ai-stylist', 'AI Stylist']].map(([to, label]) => (
                <Link key={to} to={to} className="text-sm text-brand-muted hover:text-white transition-colors">{label}</Link>
              ))}
            </div>
          </div>
          <div>
            <p className="label mb-4">Account</p>
            <div className="flex flex-col gap-3">
              {[['/login', 'Login'], ['/register', 'Register'], ['/orders', 'Orders'], ['/profile', 'Profile']].map(([to, label]) => (
                <Link key={to} to={to} className="text-sm text-brand-muted hover:text-white transition-colors">{label}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-brand-gray-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-brand-muted font-mono">© 2024 STREETWEARX. ALL RIGHTS RESERVED.</p>
          <p className="text-xs text-brand-muted font-mono">BUILT FOR THE CULTURE</p>
        </div>
      </div>
    </footer>
  );
}
