import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProfileModal from './ProfileModal';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-ink font-semibold' : 'text-slate hover:text-ink'}`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isWelcomeRegistration, setIsWelcomeRegistration] = useState(false);

  useEffect(() => {
    if (location.state?.openProfile) {
      setIsProfileOpen(true);
      if (location.state?.isNew) {
        setIsWelcomeRegistration(true);
      }
      // clear navigation state
      window.history.replaceState({}, document.title);
    }
  }, [location]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const userInitial = user?.name && user.name.trim()
    ? user.name.trim().charAt(0).toUpperCase()
    : 'U';

  const isAdmin = user?.role === 'admin';
  const dashboardLink = isAdmin ? '/admin' : '/my-applications';

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-ink font-display text-base text-paper font-bold shadow-sm">
              L
            </span>
            <span className="font-display text-lg font-bold tracking-tight text-ink">
              Ledger
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden items-center gap-7 md:flex">
            <NavLink to="/jobs" className={navLinkClass}>Open Roles</NavLink>
            {user?.role === 'applicant' && (
              <NavLink to="/my-applications" className={navLinkClass}>My Applications</NavLink>
            )}
            {user?.role === 'admin' && (
              <NavLink to="/admin" className={navLinkClass}>Admin Console</NavLink>
            )}
          </nav>

          {/* Header Action Buttons (Right side) */}
          <div className="hidden items-center gap-3 md:flex">
            {!user ? (
              <>
                <Link to="/login" className="text-sm font-medium text-slate hover:text-ink">
                  Sign in
                </Link>
                <Link to="/register" className="btn-primary !py-2 !px-4 text-xs">
                  Create account
                </Link>
              </>
            ) : (
              <div className="flex items-center gap-2.5">
                {/* Dashboard Button */}
                <Link
                  to={dashboardLink}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-ink hover:bg-white transition-colors shadow-2xs"
                >
                  <svg className="w-3.5 h-3.5 text-slate" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                  </svg>
                  Dashboard
                </Link>



                {/* Divider Line */}
                <div className="h-4 w-[1px] bg-line/80 mx-0.5" />

                {/* Avatar Badge Circle — Click opens Profile modal for both Applicant & Admin */}
                <button
                  type="button"
                  onClick={() => {
                    setIsWelcomeRegistration(false);
                    setIsProfileOpen(true);
                  }}
                  title={`My Profile (${user.name})`}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-paper-raised text-ink font-bold text-sm shadow-2xs transition-all hover:bg-white hover:scale-105"
                >
                  {userInitial}
                </button>

                {/* Logout Icon Button */}
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="flex h-8 w-8 items-center justify-center text-slate hover:text-ink transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-sm border border-line md:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1">
              <span className="block h-0.5 w-4 bg-ink" />
              <span className="block h-0.5 w-4 bg-ink" />
            </div>
          </button>
        </div>

        {/* Mobile Dropdown */}
        {open && (
          <div className="border-t border-line bg-paper px-5 py-4 md:hidden">
            <div className="flex flex-col gap-3">
              <NavLink to="/jobs" className={navLinkClass} onClick={() => setOpen(false)}>Open Roles</NavLink>
              {user?.role === 'applicant' && (
                <NavLink to="/my-applications" className={navLinkClass} onClick={() => setOpen(false)}>My Applications</NavLink>
              )}
              {user?.role === 'admin' && (
                <NavLink to="/admin" className={navLinkClass} onClick={() => setOpen(false)}>Admin Console</NavLink>
              )}
              {!user ? (
                <div className="flex gap-3 pt-2">
                  <Link to="/login" className="btn-secondary flex-1" onClick={() => setOpen(false)}>Sign in</Link>
                  <Link to="/register" className="btn-primary flex-1" onClick={() => setOpen(false)}>Join</Link>
                </div>
              ) : (
                <div className="pt-2 border-t border-line flex flex-col gap-2">
                  <button
                    onClick={() => {
                      setOpen(false);
                      setIsProfileOpen(true);
                    }}
                    className="btn-secondary w-full text-xs justify-start"
                  >
                    👤 Profile Details ({user.name})
                  </button>
                  <button onClick={handleLogout} className="btn-danger w-full text-xs">
                    Sign out
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Profile Modal */}
      <ProfileModal
        isOpen={isProfileOpen}
        onClose={() => {
          setIsProfileOpen(false);
          setIsWelcomeRegistration(false);
        }}
        welcomeNotice={isWelcomeRegistration}
      />
    </>
  );
};

export default Navbar;
