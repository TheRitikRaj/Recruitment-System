import React from 'react';
import { Link } from 'react-router-dom';
import StatusStamp from './StatusStamp';

const formatSalary = (min, max) => {
  if (!min && !max) return null;
  const fmt = (n) => `${Math.round(n / 1000)}k`;
  return `₹${fmt(min)} – ₹${fmt(max)}`;
};

const JobCard = ({ job, showStatus }) => {
  const salary = formatSalary(job.salaryMin, job.salaryMax);
  return (
    <Link
      to={`/jobs/${job._id}`}
      className="group block ledger-rule py-6 transition-colors hover:bg-paper-raised"
    >
      <div className="flex flex-col gap-3 px-1 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-xl font-medium text-ink group-hover:underline">{job.title}</h3>
            {showStatus && <StatusStamp status={job.status} />}
          </div>
          <p className="mt-1.5 text-sm text-slate">
            {job.department} · {job.location} · {job.type}
          </p>
          <p className="mt-3 line-clamp-2 max-w-2xl text-sm text-ink/70">{job.description}</p>
        </div>
        <div className="flex shrink-0 flex-col items-start gap-2 sm:items-end">
          {salary && <span className="font-mono text-sm text-ink">{salary}</span>}
          <span className="rounded-sm border border-line bg-white px-2 py-0.5 font-mono text-[11px] uppercase tracking-wide text-slate">
            {job.experienceLevel}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default JobCard;
