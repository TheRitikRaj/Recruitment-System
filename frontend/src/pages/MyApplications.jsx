import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import Loader from '../components/Loader';
import StatusStamp from '../components/StatusStamp';

const MyApplications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [withdrawing, setWithdrawing] = useState(null);

  const fetchApps = async () => {
    setLoading(true);
    const res = await api.get('/applications/mine');
    setApplications(res.data.applications);
    setLoading(false);
  };

  useEffect(() => {
    fetchApps();
  }, []);

  const handleWithdraw = async (id) => {
    if (!confirm('Withdraw this application? This cannot be undone.')) return;
    setWithdrawing(id);
    try {
      await api.delete(`/applications/${id}`);
      setApplications((prev) => prev.filter((a) => a._id !== id));
    } finally {
      setWithdrawing(null);
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <p className="font-mono text-xs uppercase tracking-widest text-moss">Your Ledger</p>
      <h1 className="mt-2 font-display text-3xl font-medium text-ink">My applications</h1>

      <div className="mt-8">
        {loading && <Loader label="Fetching your applications" />}
        {!loading && applications.length === 0 && (
          <div className="ledger-rule py-12 text-center">
            <p className="text-sm text-slate">You haven't applied to any roles yet.</p>
            <Link to="/jobs" className="btn-primary mt-4 inline-flex">Browse open roles</Link>
          </div>
        )}

        {!loading && applications.map((app) => (
          <div key={app._id} className="ledger-rule flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link to={`/jobs/${app.job?._id}`} className="font-display text-lg font-medium text-ink hover:underline">
                  {app.job?.title || 'Job removed'}
                </Link>
                <StatusStamp status={app.status} />
              </div>
              <p className="mt-1 text-sm text-slate">{app.job?.department} · {app.job?.location}</p>
              <p className="mt-1 font-mono text-xs text-slate">Applied {new Date(app.createdAt).toLocaleDateString()}</p>
              {app.notes && (
                <p className="mt-2 max-w-md rounded-sm border border-line bg-paper-raised px-3 py-2 text-sm text-ink/80">
                  <span className="font-semibold">Admin note: </span>{app.notes}
                </p>
              )}
            </div>
            {app.status === 'Applied' && (
              <button
                onClick={() => handleWithdraw(app._id)}
                disabled={withdrawing === app._id}
                className="btn-danger shrink-0"
              >
                {withdrawing === app._id ? 'Withdrawing…' : 'Withdraw'}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyApplications;
