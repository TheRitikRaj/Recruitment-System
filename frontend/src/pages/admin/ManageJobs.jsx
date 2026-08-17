import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import StatusStamp from '../../components/StatusStamp';

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const fetchJobs = async () => {
    setLoading(true);
    const res = await api.get('/jobs', { params: { status: '' } });
    setJobs(res.data.jobs);
    setLoading(false);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const toggleStatus = async (job) => {
    setBusyId(job._id);
    const nextStatus = job.status === 'Open' ? 'Closed' : 'Open';
    try {
      await api.put(`/jobs/${job._id}`, { status: nextStatus });
      setJobs((prev) => prev.map((j) => (j._id === job._id ? { ...j, status: nextStatus } : j)));
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (job) => {
    if (!confirm(`Delete "${job.title}"? All related applications will be removed.`)) return;
    setBusyId(job._id);
    try {
      await api.delete(`/jobs/${job._id}`);
      setJobs((prev) => prev.filter((j) => j._id !== job._id));
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-medium text-ink">Job posts</h2>
        <Link to="/admin/jobs/new" className="btn-primary">+ New job</Link>
      </div>

      <div className="mt-6">
        {loading && <Loader label="Loading jobs" />}
        {!loading && jobs.length === 0 && <p className="text-sm text-slate">No jobs posted yet.</p>}

        {!loading && jobs.map((job) => (
          <div key={job._id} className="ledger-rule flex flex-col gap-3 py-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-display text-lg font-medium text-ink">{job.title}</span>
                <StatusStamp status={job.status} />
              </div>
              <p className="mt-1 text-sm text-slate">{job.department} · {job.location} · {job.type}</p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <button onClick={() => toggleStatus(job)} disabled={busyId === job._id} className="btn-secondary !py-2 !px-3.5 text-xs">
                {job.status === 'Open' ? 'Close role' : 'Reopen role'}
              </button>
              <Link to={`/admin/jobs/${job._id}/edit`} className="btn-secondary !py-2 !px-3.5 text-xs">Edit</Link>
              <button onClick={() => handleDelete(job)} disabled={busyId === job._id} className="btn-danger !py-2 !px-3.5 text-xs">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageJobs;
