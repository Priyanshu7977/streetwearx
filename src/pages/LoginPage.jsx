import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/';

  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) { setError('All fields required'); return; }
    const res = await login(form.email, form.password);
    if (res.success) {
      navigate(res.user.role === 'admin' ? '/admin' : from, { replace: true });
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
              <span className="font-display text-white text-sm">SX</span>
            </div>
            <span className="font-display text-xl tracking-widest text-white">STREETWEARX</span>
          </Link>
          <h1 className="font-display text-4xl tracking-wider text-white">WELCOME BACK</h1>
          <p className="text-brand-muted text-sm font-mono mt-2">Sign in to your account</p>
        </div>

        <div className="border border-brand-gray-border bg-brand-gray p-8">
          {error && (
            <div className="border border-brand-red/50 bg-brand-red/10 p-3 mb-6">
              <p className="text-brand-red text-xs font-mono tracking-wide">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="label block mb-2">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className="input-dark"
                autoComplete="email"
              />
            </div>
            <div>
              <label className="label block mb-2">Password</label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="input-dark"
                autoComplete="current-password"
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary mt-2 disabled:opacity-50">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-brand-muted text-sm font-body">
              No account?{' '}
              <Link to="/register" className="text-brand-red hover:text-red-400 transition-colors font-medium">
                Create one
              </Link>
            </p>
          </div>

          {/* Demo creds hint */}
          <div className="mt-6 pt-6 border-t border-brand-gray-border">
            <p className="text-[10px] tracking-widest uppercase text-brand-muted font-mono text-center mb-3">Demo Credentials</p>
            <div className="flex flex-col gap-2 text-[10px] font-mono text-brand-muted text-center">
              <p>Admin: admin@streetwearx.com / admin123</p>
              <p>User: register your own account</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
