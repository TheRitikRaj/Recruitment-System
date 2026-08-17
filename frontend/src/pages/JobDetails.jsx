import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import StatusStamp from '../components/StatusStamp';

const JobDetails = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [applying, setApplying] = useState(false);
  const [coverLetter, setCoverLetter] = useState('');
  const [resumeFile, setResumeFile] = useState(null);
  const [message, setMessage] = useState(null);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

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
  }, [user, id]);

  const handleApply = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login', { state: { from: `/jobs/${id}` } });
      return;
    }
    setApplying(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append('jobId', id);
      formData.append('coverLetter', coverLetter);
      if (resumeFile) formData.append('resume', resumeFile);
      await api.post('/applications', formData);
      setMessage({ type: 'success', text: 'Application submitted. You can track it under My Applications.' });
      setAlreadyApplied(true);
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'Could not submit application.' });
    } finally {
      setApplying(false);
    }
  };

  if (loading) return <Loader label="Loading role" />;
  if (!job) return <div className="mx-auto max-w-3xl px-5 py-16 text-sm text-slate">Job not found. <Link to="/jobs" className="underline">Back to roles</Link></div>;

  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <Link to="/jobs" className="text-sm text-slate hover:text-ink">← Back to roles</Link>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <h1 className="font-display text-3xl font-medium text-ink">{job.title}</h1>
        <StatusStamp status={job.status} />
      </div>
      <p className="mt-2 text-sm text-slate">{job.department} · {job.location} · {job.type} · {job.experienceLevel} level</p>
      {(job.salaryMin || job.salaryMax) > 0 && (
        <p className="mt-1 font-mono text-sm text-ink">₹{job.salaryMin?.toLocaleString()} – ₹{job.salaryMax?.toLocaleString()} / year</p>
      )}

      <div className="mt-8 ledger-rule pb-8">
        <h2 className="font-display text-lg font-medium text-ink">About the role</h2>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink/80">{job.description}</p>
      </div>

      {job.responsibilities?.length > 0 && (
        <div className="mt-8 ledger-rule pb-8">
          <h2 className="font-display text-lg font-medium text-ink">Responsibilities</h2>
          <ul className="mt-3 space-y-2">
            {job.responsibilities.map((r, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-ink/80">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-moss" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      {job.requirements?.length > 0 && (
        <div className="mt-8 ledger-rule pb-8">
          <h2 className="font-display text-lg font-medium text-ink">Requirements</h2>
          <ul className="mt-3 space-y-2">
            {job.requirements.map((r, i) => (
              <li key={i} className="flex gap-2.5 text-sm text-ink/80">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-moss" />
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-10">
        <h2 className="font-display text-lg font-medium text-ink">Apply for this role</h2>

        {message && (
          <div className={`mt-3 rounded-sm border px-3.5 py-2.5 text-sm ${message.type === 'success' ? 'border-moss/40 bg-moss-soft text-moss' : 'border-brick/40 bg-brick-soft text-brick'}`}>
            {message.text}
          </div>
        )}

        {job.status !== 'Open' && (
          <p className="mt-3 text-sm text-slate">This role is not currently accepting applications.</p>
        )}

        {job.status === 'Open' && alreadyApplied && (
          <p className="mt-3 text-sm text-slate">You've already applied to this role. Check <Link to="/my-applications" className="underline">My Applications</Link> for status.</p>
        )}

        {job.status === 'Open' && !alreadyApplied && (
          <form onSubmit={handleApply} className="mt-4 max-w-xl space-y-4">
            <div>
              <label className="field-label" htmlFor="coverLetter">Cover letter</label>
              <textarea id="coverLetter" rows={5} className="field-input" placeholder="Tell us why you're a great fit…" value={coverLetter} onChange={(e) => setCoverLetter(e.target.value)} />
            </div>
            <div>
              <label className="field-label" htmlFor="resume">Resume (PDF or Word, max 5MB)</label>
              <input
                id="resume"
                type="file"
                accept=".pdf,.doc,.docx"
                className="field-input file:mr-3 file:cursor-pointer file:rounded-sm file:border-0 file:bg-ink file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-paper hover:file:bg-ink-soft"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />
              <p className="mt-1.5 text-xs text-slate">Upload your resume as a PDF, DOC, or DOCX file.</p>
            </div>
            <button type="submit" disabled={applying} className="btn-primary">
              {applying ? 'Submitting…' : user ? 'Submit application' : 'Sign in to apply'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default JobDetails;
