import React from 'react';

const STYLES = {
  Applied: 'border-slate/40 text-slate bg-white',
  'Under Review': 'border-ochre/50 text-ochre bg-ochre-soft',
  Shortlisted: 'border-ochre/50 text-ochre bg-ochre-soft',
  Interview: 'border-ink/30 text-ink bg-white',
  Hired: 'border-moss/50 text-moss bg-moss-soft',
  Rejected: 'border-brick/40 text-brick bg-brick-soft',
  Open: 'border-moss/50 text-moss bg-moss-soft',
  Closed: 'border-brick/40 text-brick bg-brick-soft',
  Draft: 'border-slate/40 text-slate bg-white',
};

const StatusStamp = ({ status }) => {
  const cls = STYLES[status] || 'border-slate/40 text-slate bg-white';
  return (
    <span className={`stamp ${cls} -rotate-1`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
};

export default StatusStamp;
