import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="pt-16 min-h-screen">
      <div className="border-b border-brand-gray-border bg-brand-gray">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
          <h1 className="font-display text-5xl tracking-wider text-white">PROFILE</h1>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="border border-brand-gray-border bg-brand-gray p-8 mb-6">
          <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-16 bg-brand-red flex items-center justify-center">
              <span className="font-display text-white text-2xl">{user.name[0].toUpperCase()}</span>
            </div>
            <div>
              <h2 className="font-display text-2xl text-white tracking-wider">{user.name.toUpperCase()}</h2>
              <p className="text-brand-muted text-sm font-mono">{user.email}</p>
              <span className={`text-[10px] tracking-widest uppercase font-mono px-2 py-0.5 border mt-1 inline-block ${user.role === 'admin' ? 'border-brand-orange text-brand-orange' : 'border-brand-gray-border text-brand-muted'}`}>
                {user.role}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { label: 'Name', value: user.name },
              { label: 'Email', value: user.email },
              { label: 'Role', value: user.role },
              { label: 'Member Since', value: 'StreetWearX Member' },
            ].map(({ label, value }) => (
              <div key={label} className="border border-brand-gray-border p-4">
                <p className="label mb-1">{label}</p>
                <p className="text-sm text-brand-text font-body">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <Link to="/orders" className="border border-brand-gray-border bg-brand-gray p-4 hover:border-white transition-colors flex items-center justify-between group">
            <span className="text-sm font-body text-brand-text group-hover:text-white transition-colors">Order History</span>
            <svg className="w-4 h-4 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          <Link to="/ai-stylist" className="border border-brand-gray-border bg-brand-gray p-4 hover:border-brand-red transition-colors flex items-center justify-between group">
            <span className="text-sm font-body text-brand-text group-hover:text-white transition-colors">AI Stylist</span>
            <svg className="w-4 h-4 text-brand-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          {user.role === 'admin' && (
            <Link to="/admin" className="border border-brand-orange/50 bg-brand-gray p-4 hover:border-brand-orange transition-colors flex items-center justify-between group">
              <span className="text-sm font-body text-brand-orange">Admin Dashboard</span>
              <svg className="w-4 h-4 text-brand-orange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          )}
          <button onClick={handleLogout} className="border border-brand-red/40 bg-brand-gray p-4 hover:border-brand-red transition-colors flex items-center justify-between group text-left">
            <span className="text-sm font-body text-brand-red">Sign Out</span>
            <svg className="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
