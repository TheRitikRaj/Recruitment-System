import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const linkClass = ({ isActive }) =>
  `block rounded-sm px-3.5 py-2.5 text-sm font-medium transition-colors ${
    isActive ? 'bg-ink text-paper' : 'text-ink/70 hover:bg-ink/5 hover:text-ink'
  }`;

const AdminLayout = () => {
  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <p className="font-mono text-xs uppercase tracking-widest text-moss">Admin Console</p>
      <h1 className="mt-1 font-display text-3xl font-medium text-ink">Recruitment control panel</h1>

      <div className="mt-8 grid gap-8 md:grid-cols-[200px,1fr]">
        <aside className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
          <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
          <NavLink to="/admin/jobs" className={linkClass}>Job Posts</NavLink>
          <NavLink to="/admin/applications" className={linkClass}>Applications</NavLink>
          <NavLink to="/admin/applicants" className={linkClass}>Applicant Records</NavLink>
        </aside>
        <div className="min-w-0">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AdminLayout;
