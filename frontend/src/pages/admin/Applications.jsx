import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import { fileUrl } from '../../api/fileUrl';
import Loader from '../../components/Loader';
import StatusStamp from '../../components/StatusStamp';

const STATUS_OPTIONS = ['Applied', 'Under Review', 'Shortlisted', 'Interview', 'Rejected', 'Hired'];

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [savingId, setSavingId] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [noteDraft, setNoteDraft] = useState('');

  const fetchApplications = async () => {
    setLoading(true);
    const params = {};
    if (statusFilter) params.status = statusFilter;
    const res = await api.get('/applications', { params });
    setApplications(res.data.applications);
    setLoading(false);
  };

  useEffect(() => {
    fetchApplications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  const handleStatusChange = async (app, status) => {
    setSavingId(app._id);
    try {
      await api.put(`/applications/${app._id}`, { status });
      setApplications((prev) => prev.map((a) => (a._id === app._id ? { ...a, status } : a)));
    } finally {
      setSavingId(null);
    }
  };

  const openNotes = (app) => {
    setExpanded(expanded === app._id ? null : app._id);
    setNoteDraft(app.notes || '');
  };

  const saveNotes = async (app) => {
    setSavingId(app._id);
    try {
      await api.put(`/applications/${app._id}`, { notes: noteDraft });
      setApplications((prev) => prev.map((a) => (a._id === app._id ? { ...a, notes: noteDraft } : a)));
      setExpanded(null);
    } finally {
      setSavingId(null);
    }
  };

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-display text-xl font-medium text-ink">Applications</h2>
        <select className="field-input !w-auto" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUS_OPTIONS.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="mt-6">
        {loading && <Loader label="Loading applications" />}
        {!loading && applications.length === 0 && <p className="text-sm text-slate">No applications found.</p>}

        {!loading && applications.map((app) => (
          <div key={app._id} className="ledger-rule py-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-display text-lg font-medium text-ink">{app.applicant?.name}</span>
                  <StatusStamp status={app.status} />
                </div>
                <p className="mt-1 text-sm text-slate">
                  {app.email || app.applicant?.email} {(app.phone || app.applicant?.phone) && `· ${app.phone || app.applicant?.phone}`}
                </p>
                <p className="mt-1 text-sm text-ink/70">
                  Applied for <span className="font-medium text-ink">{app.job?.title}</span> · {app.job?.department}
                </p>
                {(app.qualification || app.university || app.experience) && (
                  <p className="mt-1 text-xs text-slate/80">
                    <span className="font-semibold text-ink">{app.qualification}</span> {app.university && `at ${app.university}`} {app.graduationYear && `(${app.graduationYear})`} {app.experience && `· ${app.experience}`}
                  </p>
                )}
                {app.skills?.length > 0 && (
                  <div className="mt-1.5 flex flex-wrap gap-1">
                    {app.skills.map((s, idx) => (
                      <span key={idx} className="rounded-md bg-moss-soft px-2 py-0.5 text-[10px] font-semibold text-moss">
                        {s}
                      </span>
                    ))}
                  </div>
                )}
                <p className="mt-1 font-mono text-xs text-slate">Submitted {new Date(app.createdAt).toLocaleDateString()}</p>
                {app.resumeUrl && (
                  <a href={fileUrl(app.resumeUrl)} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-medium text-moss hover:underline">
                    View resume ↗
                  </a>
                )}
                {app.coverLetter && (
                  <p className="mt-2 max-w-xl rounded-sm border border-line bg-paper-raised px-3 py-2 text-sm text-ink/80">{app.coverLetter}</p>
                )}
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
                <select
                  className="field-input !w-auto text-xs"
                  value={app.status}
                  disabled={savingId === app._id}
                  onChange={(e) => handleStatusChange(app, e.target.value)}
                >
                  {STATUS_OPTIONS.map((s) => <option key={s}>{s}</option>)}
                </select>
                <button onClick={() => openNotes(app)} className="text-xs font-medium text-slate hover:text-ink">
                  {expanded === app._id ? 'Close notes' : app.notes ? 'Edit note' : '+ Add note'}
                </button>
              </div>
            </div>

            {expanded === app._id && (
              <div className="mt-3 max-w-xl">
                <textarea
                  className="field-input"
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Internal note about this candidate…"
                />
                <button onClick={() => saveNotes(app)} disabled={savingId === app._id} className="btn-secondary mt-2 !py-1.5 !px-3 text-xs">
                  Save note
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Applications;
