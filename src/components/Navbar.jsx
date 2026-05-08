import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const location = useLocation();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/shop', label: 'Shop' },
    { to: '/ai-stylist', label: 'AI Stylist' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-brand-dark/95 backdrop-blur-sm border-b border-brand-gray-border' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
              <span className="font-display text-white text-sm">SX</span>
            </div>
            <span className="font-display text-xl tracking-widest text-white group-hover:text-brand-red transition-colors">
              STREETWEARX
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`text-xs tracking-widest uppercase font-body font-medium transition-colors ${
                  location.pathname === to
                    ? 'text-brand-red'
                    : 'text-brand-muted hover:text-white'
                }`}
              >
                {label}
              </Link>
            ))}
            {isAdmin && (
              <Link
                to="/admin"
                className={`text-xs tracking-widest uppercase font-body font-medium transition-colors ${
                  location.pathname === '/admin' ? 'text-brand-orange' : 'text-brand-muted hover:text-brand-orange'
                }`}
              >
                Admin
              </Link>
            )}
          </nav>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <Link to="/orders" className="text-xs tracking-widest uppercase text-brand-muted hover:text-white transition-colors">
                  Orders
                </Link>
                <Link to="/profile" className="text-xs tracking-widest uppercase text-brand-muted hover:text-white transition-colors">
                  {user.name.split(' ')[0]}
                </Link>
                <button onClick={handleLogout} className="text-xs tracking-widest uppercase text-brand-muted hover:text-brand-red transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="text-xs tracking-widest uppercase text-brand-muted hover:text-white transition-colors">
                Login
              </Link>
            )}
            <Link to="/cart" className="relative flex items-center justify-center w-10 h-10 border border-brand-gray-border hover:border-brand-red transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-brand-red text-white text-[10px] font-mono flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <Link to="/cart" className="relative flex items-center justify-center w-9 h-9">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-red text-white text-[10px] font-mono flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="w-9 h-9 flex flex-col items-center justify-center gap-1.5">
              <span className={`block w-5 h-px bg-white transition-all ${menuOpen ? 'rotate-45 translate-y-1.5' : ''}`} />
              <span className={`block w-5 h-px bg-white transition-all ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-px bg-white transition-all ${menuOpen ? '-rotate-45 -translate-y-1.5' : ''}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`md:hidden border-t border-brand-gray-border bg-brand-dark transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-96' : 'max-h-0'}`}>
        <div className="px-4 py-6 flex flex-col gap-5">
          {navLinks.map(({ to, label }) => (
            <Link key={to} to={to} className="text-sm tracking-widest uppercase text-brand-text hover:text-brand-red transition-colors">
              {label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className="text-sm tracking-widest uppercase text-brand-orange">Admin</Link>
          )}
          <div className="border-t border-brand-gray-border pt-4 flex flex-col gap-4">
            {user ? (
              <>
                <Link to="/orders" className="text-sm tracking-widest uppercase text-brand-muted">Orders</Link>
                <Link to="/profile" className="text-sm tracking-widest uppercase text-brand-muted">Profile</Link>
                <button onClick={handleLogout} className="text-left text-sm tracking-widest uppercase text-brand-red">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-sm tracking-widest uppercase text-brand-muted">Login</Link>
                <Link to="/register" className="text-sm tracking-widest uppercase text-brand-muted">Register</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
