import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const ProfileModal = ({ isOpen, onClose, welcomeNotice }) => {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [headline, setHeadline] = useState('');
  const [location, setLocation] = useState('');
  const [skills, setSkills] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (user && isOpen) {
      setName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      setHeadline(user.headline || '');
      setLocation(user.location || '');
      if (user.skills?.length) {
        setSkills(user.skills.join(', '));
      } else {
        setSkills('');
      }
    }
  }, [user, isOpen]);

  if (!isOpen || !user) return null;

  const isAdmin = user.role === 'admin';
  const userDisplayName = name.trim() || user.name || '';
  const avatarInitial = userDisplayName ? userDisplayName.charAt(0).toUpperCase() : 'A';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const payload = { name, email };
      if (!isAdmin) {
        payload.phone = phone;
        payload.headline = headline;
        payload.location = location;
        payload.skills = typeof skills === 'string'
          ? skills.split(',').map((s) => s.trim()).filter(Boolean)
          : skills;
      }

      if (password.trim()) {
        if (password.length < 6) {
          setMessage({ type: 'error', text: 'Password must be at least 6 characters.' });
          setSaving(false);
          return;
        }
        payload.password = password;
      }

      const res = await api.put('/auth/me', payload);
      updateUser(res.data.user);
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setPassword('');
      setTimeout(() => {
        setMessage(null);
        onClose();
      }, 1200);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-lg rounded-2xl border border-line bg-paper-raised shadow-2xl transition-all">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-bold text-paper text-sm shadow-sm shrink-0">
              {avatarInitial}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold text-ink">
                  {isAdmin ? 'Admin Profile' : 'My Profile'}
                </h3>
                {isAdmin && (
                  <span className="rounded bg-ink px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-paper">
                    System Admin
                  </span>
                )}
              </div>
              <p className="text-xs text-slate">
                {isAdmin ? 'Manage admin credentials & password' : 'Update your personal details & password'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate hover:bg-line/40 hover:text-ink transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Welcome Notice for New Registration */}
        {welcomeNotice && !isAdmin && (
          <div className="mx-6 mt-4 rounded-xl border border-moss/30 bg-moss-soft p-3 text-xs font-semibold text-moss">
            🎉 Account created! Please review and complete your profile details below.
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {message && (
            <div
              className={`rounded-lg border px-4 py-2.5 text-xs font-medium ${
                message.type === 'success'
                  ? 'border-moss/40 bg-moss-soft text-moss'
                  : 'border-brick/40 bg-brick-soft text-brick'
              }`}
            >
              {message.text}
            </div>
          )}

          {/* Admin vs Applicant Form Fields */}
          {isAdmin ? (
            /* Admin Only Fields */
            <div className="space-y-4">
              <div>
                <label className="field-label" htmlFor="admin-name">
                  Full Name <span className="text-brick">*</span>
                </label>
                <input
                  id="admin-name"
                  type="text"
                  required
                  className="field-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="admin-email">
                  Email Address <span className="text-brick">*</span>
                </label>
                <input
                  id="admin-email"
                  type="email"
                  required
                  className="field-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
          ) : (
            /* Applicant Fields */
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label" htmlFor="profile-name">
                    Full Name <span className="text-brick">*</span>
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    required
                    className="field-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="profile-email">
                    Email Address <span className="text-brick">*</span>
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    required
                    className="field-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="field-label" htmlFor="profile-phone">
                    Mobile / Phone No
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    className="field-input"
                    placeholder="+91 9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>

                <div>
                  <label className="field-label" htmlFor="profile-location">
                    Location
                  </label>
                  <input
                    id="profile-location"
                    type="text"
                    className="field-input"
                    placeholder="e.g. Jaipur, India"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="field-label" htmlFor="profile-headline">
                  Professional Headline / Designation
                </label>
                <input
                  id="profile-headline"
                  type="text"
                  className="field-input"
                  placeholder="e.g. Full Stack Developer"
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
              </div>

              <div>
                <label className="field-label" htmlFor="profile-skills">
                  Skills
                </label>
                <input
                  id="profile-skills"
                  type="text"
                  className="field-input"
                  placeholder="Comma-separated, e.g. React, Node.js, SQL"
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                />
              </div>
            </>
          )}

          {/* Change Password (Common for both Admin & Applicant) */}
          <div className="border-t border-line pt-4 mt-2">
            <label className="field-label" htmlFor="profile-password">
              Change Password <span className="text-slate/60 font-normal lowercase">(leave blank to keep current)</span>
            </label>
            <div className="relative">
              <input
                id="profile-password"
                type={showPassword ? 'text' : 'password'}
                className="field-input pr-10"
                placeholder="New password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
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

          {/* Footer Actions */}
          <div className="flex items-center justify-end gap-3 border-t border-line pt-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary !py-2 !px-4 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="btn-primary !py-2 !px-5 text-xs font-semibold"
            >
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProfileModal;
