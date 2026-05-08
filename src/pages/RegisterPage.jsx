import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RegisterPage() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) { setError('All fields required'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return; }
    if (form.password !== form.confirm) { setError('Passwords do not match'); return; }
    const res = await register(form.name, form.email, form.password);
    if (res.success) {
      navigate('/');
    } else {
      setError(res.message);
    }
  };

  return (
    <div className="pt-16 min-h-screen flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 mb-8">
            <div className="w-8 h-8 bg-brand-red flex items-center justify-center">
              <span className="font-display text-white text-sm">SX</span>
            </div>
            <span className="font-display text-xl tracking-widest text-white">STREETWEARX</span>
          </Link>
          <h1 className="font-display text-4xl tracking-wider text-white">JOIN THE CULTURE</h1>
          <p className="text-brand-muted text-sm font-mono mt-2">Create your account</p>
        </div>

        <div className="border border-brand-gray-border bg-brand-gray p-8">
          {error && (
            <div className="border border-brand-red/50 bg-brand-red/10 p-3 mb-6">
              <p className="text-brand-red text-xs font-mono tracking-wide">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="label block mb-2">Full Name</label>
              <input type="text" name="name" value={form.name} onChange={handleChange}
                placeholder="Your Name" className="input-dark" autoComplete="name" />
            </div>
            <div>
              <label className="label block mb-2">Email</label>
              <input type="email" name="email" value={form.email} onChange={handleChange}
                placeholder="your@email.com" className="input-dark" autoComplete="email" />
            </div>
            <div>
              <label className="label block mb-2">Password</label>
              <input type="password" name="password" value={form.password} onChange={handleChange}
                placeholder="Min 6 characters" className="input-dark" autoComplete="new-password" />
            </div>
            <div>
              <label className="label block mb-2">Confirm Password</label>
              <input type="password" name="confirm" value={form.confirm} onChange={handleChange}
                placeholder="Repeat password" className="input-dark" autoComplete="new-password" />
            </div>
            <button type="submit" disabled={loading} className="btn-primary mt-2 disabled:opacity-50">
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-brand-muted text-sm font-body">
              Already in?{' '}
              <Link to="/login" className="text-brand-red hover:text-red-400 transition-colors font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
