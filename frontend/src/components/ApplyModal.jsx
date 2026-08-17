import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const ApplyModal = ({ isOpen, onClose, job, onSuccess }) => {
  const { user } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [qualification, setQualification] = useState('');
  const [university, setUniversity] = useState('');
  const [graduationYear, setGraduationYear] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const [coverLetter, setCoverLetter] = useState('');
  const [resumeFile, setResumeFile] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (user) {
      setFullName(user.name || '');
      setEmail(user.email || '');
      setPhone(user.phone || '');
      if (user.skills?.length) {
        setSkills(user.skills.join(', '));
      }
    }
  }, [user]);

  if (!isOpen || !job) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('jobId', job._id);
      formData.append('fullName', fullName);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('address', address);
      formData.append('qualification', qualification);
      formData.append('university', university);
      formData.append('graduationYear', graduationYear);
      formData.append('experience', experience);
      formData.append('skills', skills);
      formData.append('coverLetter', coverLetter);
      if (resumeFile) {
        formData.append('resume', resumeFile);
      }

      await api.post('/applications', formData);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not submit application. Please check your inputs.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl rounded-2xl border border-line bg-paper-raised shadow-2xl transition-all my-6">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="font-display text-xl font-semibold text-ink">
            Apply for {job.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate hover:bg-line/40 hover:text-ink transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {error && (
            <div className="rounded-lg border border-brick/40 bg-brick-soft px-4 py-2.5 text-xs text-brick font-medium">
              {error}
            </div>
          )}

          {/* 2-Column Grid Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="field-label" htmlFor="apply-fullname">
                Full Name <span className="text-brick">*</span>
              </label>
              <input
                id="apply-fullname"
                type="text"
                required
                className="field-input"
                placeholder="e.g. John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="apply-email">
                Email <span className="text-brick">*</span>
              </label>
              <input
                id="apply-email"
                type="email"
                required
                className="field-input"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* 2-Column Grid Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="field-label" htmlFor="apply-phone">
                Phone <span className="text-brick">*</span>
              </label>
              <input
                id="apply-phone"
                type="tel"
                required
                className="field-input"
                placeholder="Enter phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="apply-address">
                Address <span className="text-brick">*</span>
              </label>
              <input
                id="apply-address"
                type="text"
                required
                className="field-input"
                placeholder="City, State"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>
          </div>

          {/* 2-Column Grid Row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="field-label" htmlFor="apply-qualification">
                Qualification <span className="text-brick">*</span>
              </label>
              <input
                id="apply-qualification"
                type="text"
                required
                className="field-input"
                placeholder="e.g. B.Tech, Computer Science"
                value={qualification}
                onChange={(e) => setQualification(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="apply-university">
                University <span className="text-brick">*</span>
              </label>
              <input
                id="apply-university"
                type="text"
                required
                className="field-input"
                placeholder="Your university or college name"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
              />
            </div>
          </div>

          {/* 2-Column Grid Row 4 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="field-label" htmlFor="apply-gradyear">
                Graduation Year <span className="text-brick">*</span>
              </label>
              <input
                id="apply-gradyear"
                type="text"
                required
                className="field-input"
                placeholder="e.g. 2025"
                value={graduationYear}
                onChange={(e) => setGraduationYear(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="apply-experience">
                Experience
              </label>
              <input
                id="apply-experience"
                type="text"
                className="field-input"
                placeholder="e.g. Fresher, or 2 years"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />
            </div>
          </div>

          {/* Skills */}
          <div>
            <label className="field-label" htmlFor="apply-skills">
              Skills
            </label>
            <input
              id="apply-skills"
              type="text"
              className="field-input"
              placeholder="Comma-separated, e.g. React, Node.js, SQL"
              value={skills}
              onChange={(e) => setSkills(e.target.value)}
            />
            <p className="mt-1 text-[11px] text-slate">Comma-separated, e.g. React, Node.js, SQL</p>
          </div>

          {/* Cover Letter */}
          <div>
            <label className="field-label" htmlFor="apply-coverletter">
              Cover Letter <span className="text-brick">*</span>
            </label>
            <textarea
              id="apply-coverletter"
              required
              rows={4}
              className="field-input resize-none"
              placeholder="Tell the employer why you're a great fit for this role..."
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
            />
          </div>

          {/* Resume Upload Box */}
          <div>
            <label className="field-label">
              Resume <span className="text-brick">*</span>
            </label>
            <label
              htmlFor="resume-upload"
              className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed border-line rounded-xl bg-paper cursor-pointer hover:border-ink transition-colors text-center"
            >
              <svg className="w-8 h-8 text-slate mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <span className="text-sm font-medium text-ink">
                {resumeFile ? resumeFile.name : 'Click to select your resume (PDF, DOC, DOCX)'}
              </span>
              <span className="text-xs text-slate mt-1">Accepted formats: PDF, DOC, DOCX</span>
              <input
                id="resume-upload"
                type="file"
                accept=".pdf,.doc,.docx"
                className="hidden"
                onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          {/* Modal Footer */}
          <div className="flex items-center justify-end gap-3 border-t border-line pt-4 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary !py-2.5 !px-5 text-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="btn-primary !py-2.5 !px-6 text-sm font-semibold"
            >
              {submitting ? 'Submitting...' : 'Submit Application'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ApplyModal;
