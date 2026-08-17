import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(form);
      navigate('/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[75vh] max-w-md flex-col justify-center px-5 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-moss">Join the ledger</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-ink">Create your account</h1>
      <p className="mt-2 text-sm text-slate">Apply to roles and track your applications.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-5">
        {error && (
          <div className="rounded-sm border border-brick/40 bg-brick-soft px-3.5 py-2.5 text-sm text-brick">{error}</div>
        )}
        <div>
          <label className="field-label" htmlFor="name">Full name</label>
          <input id="name" name="name" required className="field-input" value={form.name} onChange={handleChange} placeholder="Jordan Rivera" />
        </div>
        <div>
          <label className="field-label" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className="field-input" value={form.email} onChange={handleChange} placeholder="you@example.com" />
        </div>
        <div>
          <label className="field-label" htmlFor="phone">Phone (optional)</label>
          <input id="phone" name="phone" className="field-input" value={form.phone} onChange={handleChange} placeholder="+91 90000 00000" />
        </div>
        <div>
          <label className="field-label" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" required minLength={6} className="field-input" value={form.password} onChange={handleChange} placeholder="At least 6 characters" />
        </div>
        <button type="submit" disabled={loading} className="btn-primary w-full">
          {loading ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        Already registered? <Link to="/login" className="font-medium text-ink hover:underline">Sign in</Link>
      </p>
    </div>
  );
};

export default Register;
