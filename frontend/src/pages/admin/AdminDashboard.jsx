import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Loader from '../../components/Loader';

const StatCard = ({ label, value, accent }) => (
  <div className="rounded-sm border border-line bg-white p-5 shadow-card">
    <p className="font-mono text-[11px] uppercase tracking-widest text-slate">{label}</p>
    <p className={`mt-2 font-display text-3xl font-medium ${accent || 'text-ink'}`}>{value}</p>
  </div>
);

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/jobs/stats/summary').then((res) => setStats(res.data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader label="Loading dashboard" />;

  return (
    <div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard label="Total Jobs" value={stats.totalJobs} />
        <StatCard label="Open Jobs" value={stats.openJobs} accent="text-moss" />
        <StatCard label="Applications" value={stats.totalApplications} />
        <StatCard label="Hired" value={stats.hired} accent="text-moss" />
      </div>

      <div className="mt-8 rounded-sm border border-line bg-white p-6 shadow-card">
        <h2 className="font-display text-lg font-medium text-ink">Applications by status</h2>
        <div className="mt-4 space-y-3">
          {stats.byStatus.length === 0 && <p className="text-sm text-slate">No applications yet.</p>}
          {stats.byStatus.map((s) => (
            <div key={s._id} className="flex items-center gap-3">
              <span className="w-32 shrink-0 font-mono text-xs uppercase tracking-wide text-slate">{s._id}</span>
              <div className="h-2 flex-1 rounded-full bg-paper-raised">
                <div
                  className="h-2 rounded-full bg-moss"
                  style={{ width: `${Math.min(100, (s.count / Math.max(stats.totalApplications, 1)) * 100)}%` }}
                />
              </div>
              <span className="w-6 shrink-0 text-right font-mono text-xs text-ink">{s.count}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/admin/jobs/new" className="btn-primary">+ Post a new job</Link>
        <Link to="/admin/applications" className="btn-secondary">Review applications</Link>
        <Link to="/admin/applicants" className="btn-secondary">View applicant records</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
