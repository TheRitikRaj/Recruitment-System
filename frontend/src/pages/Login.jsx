import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      const redirect = location.state?.from || (user.role === 'admin' ? '/admin' : '/jobs');
      navigate(redirect);
    } catch (err) {
      setError(err.response?.data?.message || 'Could not sign in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-5 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-moss">Welcome back</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-ink">Sign in</h1>
      <p className="mt-2 text-sm text-slate">Access your applications or admin console.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && (
          <div className="rounded-sm border border-brick/40 bg-brick-soft px-3.5 py-2.5 text-sm text-brick">{error}</div>
        )}
        <div>
          <label className="field-label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="field-input" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required className="field-input" value={form.password} onChange={handleChange} placeholder="••••••••" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        New here? <Link to="/register" className="font-medium text-ink hover:underline">Create an account</Link>
      </p>

      <div className="mt-8 rounded-sm border border-line bg-paper-raised p-4 font-mono text-xs text-slate">
        Demo admin — email: admin@recruit.com · password: Admin@123
      </div>
    </div>
  );
};

export default Login;
