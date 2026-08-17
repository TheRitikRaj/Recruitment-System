import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    headline: '',
    skills: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match. Please verify your password.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }

    setLoading(true);
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: form.phone,
        location: form.location,
        headline: form.headline,
        skills: form.skills,
        password: form.password,
      });
      navigate('/jobs', { state: { openProfile: true, isNew: true } });
    } catch (err) {
      setError(err.response?.data?.message || 'Could not create your account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[85vh] max-w-lg flex-col justify-center px-5 py-12">
      <p className="font-mono text-xs uppercase tracking-widest text-moss">Join the ledger</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-ink">Create your account</h1>
      <p className="mt-2 text-sm text-slate">Enter your details to create your profile and apply to open roles.</p>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        {error && (
          <div className="rounded-sm border border-brick/40 bg-brick-soft px-3.5 py-2.5 text-sm text-brick">{error}</div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="field-label" htmlFor="name">Full name <span className="text-brick">*</span></label>
            <input id="name" name="name" required className="field-input" value={form.name} onChange={handleChange} placeholder="e.g. John Doe" />
          </div>
          <div>
            <label className="field-label" htmlFor="email">Email <span className="text-brick">*</span></label>
            <input id="email" name="email" type="email" required className="field-input" value={form.email} onChange={handleChange} placeholder="you@example.com" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="field-label" htmlFor="phone">Mobile / Phone No <span className="text-brick">*</span></label>
            <input id="phone" name="phone" required className="field-input" value={form.phone} onChange={handleChange} placeholder="+91 9876543210" />
          </div>
          <div>
            <label className="field-label" htmlFor="location">Location</label>
            <input id="location" name="location" className="field-input" value={form.location} onChange={handleChange} placeholder="e.g. Jaipur, India" />
          </div>
        </div>

        <div>
          <label className="field-label" htmlFor="headline">Professional Headline / Designation</label>
          <input id="headline" name="headline" className="field-input" value={form.headline} onChange={handleChange} placeholder="e.g. Full Stack Developer" />
        </div>

        <div>
          <label className="field-label" htmlFor="skills">Skills</label>
          <input id="skills" name="skills" className="field-input" value={form.skills} onChange={handleChange} placeholder="Comma-separated, e.g. React, Node.js, SQL" />
        </div>

        {/* Passwords with Confirmation & View Eye Icon */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="field-label" htmlFor="password">Password <span className="text-brick">*</span></label>
            <div className="relative">
              <input
                id="password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                required
                minLength={6}
                className="field-input pr-10"
                value={form.password}
                onChange={handleChange}
                placeholder="At least 6 chars"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-ink focus:outline-none"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.03 10.03 0 013.982-.863c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m-6.177-1.127a3 3 0 11-4.243-4.243m4.243 4.243L3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="field-label" htmlFor="confirmPassword">Confirm Password <span className="text-brick">*</span></label>
            <div className="relative">
              <input
                id="confirmPassword"
                name="confirmPassword"
                type={showConfirmPassword ? 'text' : 'password'}
                required
                minLength={6}
                className="field-input pr-10"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate hover:text-ink focus:outline-none"
                title={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.03 10.03 0 013.982-.863c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m-6.177-1.127a3 3 0 11-4.243-4.243m4.243 4.243L3 3l18 18" />
                  </svg>
                ) : (
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        <button type="submit" disabled={loading} className="btn-primary w-full !py-3">
          {loading ? 'Creating account…' : 'Create account & Setup Profile'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate">
        Already registered? <Link to="/login" className="font-medium text-ink hover:underline">Sign in</Link>
      </p>
    </div>
  );
};

export default Register;
