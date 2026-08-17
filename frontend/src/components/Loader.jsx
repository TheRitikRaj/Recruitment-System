import React from 'react';

const Loader = ({ label = 'Loading' }) => (
  <div className="flex min-h-[40vh] flex-col items-center justify-center gap-3">
    <div className="h-8 w-8 animate-spin rounded-full border-2 border-ink/15 border-t-ink" />
    <p className="font-mono text-xs uppercase tracking-widest text-slate">{label}…</p>
  </div>
);

export default Loader;
