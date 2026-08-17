import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import ApplyModal from '../components/ApplyModal';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    api
      .get(`/jobs/${id}`)
      .then((res) => setJob(res.data.job))
      .catch(() => setMessage({ type: 'error', text: 'Job not found.' }))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (user?.role === 'applicant') {
      api.get('/applications/mine').then((res) => {
        const found = res.data.applications.some((a) => a.job?._id === id);
        setAlreadyApplied(found);
      });
    }

    // Saved state check
    const saved = JSON.parse(localStorage.getItem('rs_saved_jobs') || '[]');
    setIsSaved(saved.includes(id));
  }, [user, id]);

  const toggleSaveJob = () => {
    const saved = JSON.parse(localStorage.getItem('rs_saved_jobs') || '[]');
    let updated;
    if (saved.includes(id)) {
      updated = saved.filter((jobId) => jobId !== id);
      setIsSaved(false);
    } else {
      updated = [...saved, id];
      setIsSaved(true);
    }
    localStorage.setItem('rs_saved_jobs', JSON.stringify(updated));
  };

  const handleApplyClick = () => {
    if (!user) {
      navigate('/login', { state: { from: `/jobs/${id}` } });
      return;
    }
    setIsApplyModalOpen(true);
  };

  if (loading) return <Loader label="Loading role details..." />;

  if (!job) {
    return (
      <div className="mx-auto max-w-4xl px-5 py-16 text-sm text-slate">
        Job not found. <Link to="/jobs" className="underline font-medium text-ink">Back to open roles</Link>
      </div>
    );
  }

  // Format posted date and deadline
  const postedDate = job.createdAt
    ? new Date(job.createdAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Recently';

  const deadlineDate = job.applicationDeadline
    ? new Date(job.applicationDeadline).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    : '20 Aug 2026';

  const getDepartmentInitials = (dept) => {
    if (!dept) return 'LE';
    const words = dept.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/).filter((w) => w.toLowerCase() !== '&');
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return dept.slice(0, 2).toUpperCase();
  };

  const companyInitials = getDepartmentInitials(job.department);

  // Format salary display
  const salaryText = (job.salaryMin || job.salaryMax)
    ? `₹${(job.salaryMin / 100000).toFixed(0)} - ${(job.salaryMax / 100000).toFixed(0)} LPA`
    : '7-8 LPA';

  return (
    <div className="min-h-screen bg-paper py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        {/* Back Link */}
        <Link
          to="/jobs"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate hover:text-ink transition-colors mb-6"
        >
          <span>←</span> Back to jobs
        </Link>

        {message && (
          <div className="mb-6 rounded-xl border border-moss/40 bg-moss-soft p-4 text-xs font-medium text-moss">
            {message.text}
          </div>
        )}

        {/* Dashboard 2-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Main Content Column (Left ~68%) */}
          <div className="lg:col-span-8 space-y-5">
            
            {/* Card 1: Job Header Card */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-8 shadow-card">
              <div className="flex items-start gap-4">
                {/* Company Logo Badge */}
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-ink text-paper font-bold text-lg shadow-sm">
                  {companyInitials}
                </div>
                <div>
                  <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                    {job.title}
                  </h1>
                  <p className="text-sm font-medium text-slate mt-1">
                    {job.department || 'Engineering'}
                  </p>
                </div>
              </div>

              {/* Specs Grid */}
              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-4 border-t border-line pt-6">
                <div>
                  <span className="block text-[11px] font-medium text-slate/70 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Location
                  </span>
                  <span className="text-sm font-semibold text-ink mt-0.5 block">{job.location}</span>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-slate/70 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Job Type
                  </span>
                  <span className="text-sm font-semibold text-ink mt-0.5 block">{job.type}</span>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-slate/70 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Salary
                  </span>
                  <span className="text-sm font-semibold text-ink mt-0.5 block">{salaryText}</span>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-slate/70 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    Experience
                  </span>
                  <span className="text-sm font-semibold text-ink mt-0.5 block">{job.experienceLevel ? `${job.experienceLevel} level` : 'Not specified'}</span>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-slate/70 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                    Work Mode
                  </span>
                  <span className="text-sm font-semibold text-ink mt-0.5 block">Not specified</span>
                </div>

                <div>
                  <span className="block text-[11px] font-medium text-slate/70 flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Openings
                  </span>
                  <span className="text-sm font-semibold text-ink mt-0.5 block">1 positions</span>
                </div>
              </div>
            </div>

            {/* Card 2: Job Description */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-7 shadow-card">
              <h2 className="font-display text-lg font-bold text-ink">Job Description</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-ink/80">
                {job.description}
              </p>
            </div>

            {/* Card 3: Responsibilities */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-7 shadow-card">
              <h2 className="font-display text-lg font-bold text-ink">Responsibilities</h2>
              {job.responsibilities?.length > 0 ? (
                <ul className="mt-3 space-y-2.5">
                  {job.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-ink/80">Design, develop, and maintain web application components, APIs, and front-end features.</p>
              )}
            </div>

            {/* Card 4: Required Skills */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-7 shadow-card">
              <h2 className="font-display text-lg font-bold text-ink mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2.5">
                {['React', 'Node.js', 'MongoDB', 'JavaScript', 'Tailwind CSS'].map((skill, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center rounded-lg bg-moss-soft border border-moss/20 px-3 py-1.5 text-xs font-semibold text-moss"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Card 5: Qualifications */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-7 shadow-card">
              <h2 className="font-display text-lg font-bold text-ink">Qualifications</h2>
              {job.requirements?.length > 0 ? (
                <ul className="mt-3 space-y-2.5">
                  {job.requirements.map((req, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink/80">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-3 text-sm text-ink/80">Bachelor's degree in Computer Science, IT, or equivalent practical experience.</p>
              )}
            </div>

            {/* Card 6: Benefits */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-7 shadow-card">
              <h2 className="font-display text-lg font-bold text-ink">Benefits</h2>
              <p className="mt-3 text-sm text-ink/80">Competitive salary, health insurance, flexible work arrangements, learning & growth allowances.</p>
            </div>

            {/* Card 7: About the Company */}
            <div className="rounded-2xl border border-line bg-paper-raised p-6 sm:p-7 shadow-card">
              <h2 className="font-display text-lg font-bold text-ink">About the Company</h2>
              <p className="mt-3 text-sm text-ink/80">Ledger is a modern recruitment system and tech platform built for efficient hiring and applicant tracking.</p>
            </div>

          </div>

          {/* Sidebar Column (Right ~32%) */}
          <div className="lg:col-span-4 sticky top-24">
            <div className="rounded-2xl border border-line bg-paper-raised p-6 shadow-card space-y-5">
              
              {/* Date & Deadline Info */}
              <p className="text-xs font-medium text-slate text-center">
                Posted {postedDate} · Apply before {deadlineDate}
              </p>

              {/* Action Buttons */}
              <div className="space-y-3">
                {alreadyApplied ? (
                  <div className="rounded-xl bg-moss-soft border border-moss/30 p-3.5 text-center text-xs font-semibold text-moss">
                    ✓ Application Submitted
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleApplyClick}
                    disabled={job.status !== 'Open'}
                    className="w-full rounded-xl bg-ink hover:bg-ink-soft py-3 text-sm font-semibold text-paper shadow-sm transition-all disabled:opacity-50"
                  >
                    Apply Now
                  </button>
                )}

                {/* Save Job Button */}
                <button
                  type="button"
                  onClick={toggleSaveJob}
                  className={`w-full flex items-center justify-center gap-2 rounded-xl border py-2.5 text-sm font-semibold transition-all ${
                    isSaved
                      ? 'border-ink bg-ink text-paper'
                      : 'border-line bg-paper-raised text-ink hover:bg-paper'
                  }`}
                >
                  <svg className="w-4 h-4" fill={isSaved ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                  {isSaved ? 'Saved Job' : 'Save Job'}
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Apply Modal */}
      <ApplyModal
        isOpen={isApplyModalOpen}
        onClose={() => setIsApplyModalOpen(false)}
        job={job}
        onSuccess={() => {
          setAlreadyApplied(true);
          setMessage({ type: 'success', text: 'Application submitted successfully!' });
        }}
      />
    </div>
  );
};

export default JobDetails;
