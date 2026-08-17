import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import Loader from '../../components/Loader';
import StatusStamp from '../../components/StatusStamp';

const Applicants = () => {
  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [detail, setDetail] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    api.get('/users/applicants').then((res) => setApplicants(res.data.applicants)).finally(() => setLoading(false));
  }, []);

  const viewApplicant = async (a) => {
    setSelected(a._id);
    setDetailLoading(true);
    try {
      const res = await api.get(`/users/applicants/${a._id}`);
      setDetail(res.data);
    } finally {
      setDetailLoading(false);
    }
  };

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr,1fr]">
      <div>
        <h2 className="font-display text-xl font-medium text-ink">Applicant records</h2>
        <div className="mt-6">
          {loading && <Loader label="Loading applicants" />}
          {!loading && applicants.length === 0 && <p className="text-sm text-slate">No applicants registered yet.</p>}
          {!loading && applicants.map((a) => (
            <button
              key={a._id}
              onClick={() => viewApplicant(a)}
              className={`ledger-rule flex w-full items-center justify-between py-4 text-left transition-colors hover:bg-paper-raised ${selected === a._id ? 'bg-paper-raised' : ''}`}
            >
              <div>
                <p className="font-display text-base font-medium text-ink">{a.name}</p>
                <p className="text-sm text-slate">{a.email}</p>
              </div>
              <span className="font-mono text-xs text-slate">{a.applicationCount} application{a.applicationCount === 1 ? '' : 's'}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-sm border border-line bg-white p-6 shadow-card">
        {!selected && <p className="text-sm text-slate">Select an applicant to view their profile and application history.</p>}
        {selected && detailLoading && <Loader label="Loading profile" />}
        {selected && !detailLoading && detail && (
          <div>
            <h3 className="font-display text-lg font-medium text-ink">{detail.applicant.name}</h3>
            <p className="text-sm text-slate">{detail.applicant.email}</p>
            {detail.applicant.phone && <p className="text-sm text-slate">{detail.applicant.phone}</p>}
            {detail.applicant.location && <p className="text-sm text-slate">{detail.applicant.location}</p>}
            {detail.applicant.headline && <p className="mt-2 text-sm text-ink/80">{detail.applicant.headline}</p>}
            {detail.applicant.skills?.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-1.5">
                {detail.applicant.skills.map((s) => (
                  <span key={s} className="rounded-sm border border-line bg-paper-raised px-2 py-0.5 font-mono text-[11px] text-ink">{s}</span>
                ))}
              </div>
            )}

            <h4 className="mt-6 font-mono text-[11px] uppercase tracking-widest text-slate">Application history</h4>
            <div className="mt-2 space-y-3">
              {detail.applications.length === 0 && <p className="text-sm text-slate">No applications yet.</p>}
              {detail.applications.map((app) => (
                <div key={app._id} className="flex items-center justify-between ledger-rule pb-3">
                  <span className="text-sm text-ink">{app.job?.title || 'Job removed'}</span>
                  <StatusStamp status={app.status} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Applicants;
