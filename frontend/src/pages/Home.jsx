import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import JobCard from '../components/JobCard';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    api
      .get('/jobs')
      .then((res) => setJobs(res.data.jobs.slice(0, 4)))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:py-24 md:grid-cols-[1.3fr,1fr] md:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-moss">Open Recruitment Ledger</p>
            <h1 className="mt-4 max-w-xl font-display text-4xl font-medium leading-[1.1] text-ink sm:text-5xl">
              Every role. Every applicant.
              <br />
              <span className="italic text-moss">Entered, tracked, resolved.</span>
            </h1>
            <p className="mt-5 max-w-md text-base text-ink/70">
              A straightforward hiring system: post roles as an admin, apply as a
              candidate, and follow every application from submission to decision.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/jobs" className="btn-primary">Browse open roles</Link>
              {!user && <Link to="/register" className="btn-secondary">Create an account</Link>}
              {user?.role === 'admin' && <Link to="/admin/jobs/new" className="btn-secondary">Post a job</Link>}
            </div>
          </div>

          {/* Signature element: a stamped ledger card */}
          <div className="relative mx-auto w-full max-w-sm rotate-1 rounded-sm border border-line bg-paper-raised p-6 shadow-card">
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-slate">
              <span>Application No. 0148</span>
              <span>Entry Log</span>
            </div>
            <div className="mt-4 space-y-3 ledger-rule pb-4">
              <div className="flex justify-between text-sm"><span className="text-slate">Role</span><span className="text-ink">Frontend Engineer</span></div>
              <div className="flex justify-between text-sm"><span className="text-slate">Submitted</span><span className="text-ink font-mono">14 Aug 2026</span></div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-slate">Status</span>
              <span className="stamp -rotate-2 border-moss/50 bg-moss-soft text-moss">
                <span className="h-1.5 w-1.5 rounded-full bg-current" /> Shortlisted
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 sm:grid-cols-3">
          {[
            { label: 'For Applicants', title: 'Browse & apply', text: 'Search open roles, read the full brief, and submit your application with a cover note in minutes.' },
            { label: 'For Admins', title: 'Post & manage', text: 'Create job posts, edit details anytime, and close roles once they are filled.' },
            { label: 'For Everyone', title: 'Track status', text: 'Follow each application through review, interview, and final decision — no guesswork.' },
          ].map((item) => (
            <div key={item.title} className="ledger-rule pb-6 sm:border-b-0 sm:pb-0">
              <p className="font-mono text-[11px] uppercase tracking-widest text-moss">{item.label}</p>
              <h3 className="mt-2 font-display text-xl font-medium text-ink">{item.title}</h3>
              <p className="mt-2 text-sm text-ink/70">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest roles */}
      <section className="border-t border-line bg-paper-raised">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl font-medium text-ink">Latest openings</h2>
            <Link to="/jobs" className="text-sm font-medium text-moss hover:underline">View all →</Link>
          </div>
          <div className="mt-6">
            {loading && <p className="text-sm text-slate">Loading roles…</p>}
            {!loading && jobs.length === 0 && (
              <p className="text-sm text-slate">No open roles right now. Check back soon.</p>
            )}
            {!loading && jobs.map((job) => <JobCard key={job._id} job={job} />)}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
