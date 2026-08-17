import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navLinkClass = ({ isActive }) =>
  `text-sm font-medium transition-colors ${isActive ? 'text-ink' : 'text-slate hover:text-ink'}`;

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-ink font-display text-base text-paper">L</span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">Ledger</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          <NavLink to="/jobs" className={navLinkClass}>Open Roles</NavLink>
          {user?.role === 'applicant' && (
            <NavLink to="/my-applications" className={navLinkClass}>My Applications</NavLink>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={navLinkClass}>Admin Console</NavLink>
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {!user && (
            <>
              <Link to="/login" className="text-sm font-medium text-slate hover:text-ink">Sign in</Link>
              <Link to="/register" className="btn-primary !py-2 !px-4">Create account</Link>
            </>
          )}
          {user && (
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate">
                {user.name.split(' ')[0]} · <span className="uppercase">{user.role}</span>
              </span>
              <button onClick={handleLogout} className="btn-secondary !py-2 !px-4">Sign out</button>
            </div>
          )}
        </div>

        <button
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
              <button onClick={handleLogout} className="btn-secondary mt-2 w-full">Sign out</button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
