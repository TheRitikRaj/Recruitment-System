import React, { useEffect, useRef, useState } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import JobCard from '../components/JobCard';
import Loader from '../components/Loader';

const PRESET_DEPARTMENTS = [
  'Engineering & Tech',
  'Product & Design',
  'Sales & Marketing',
  'Human Resources',
  'Finance & Accounting',
  'Operations & Support',
  'Data & Analytics',
  'Legal & Compliance',
];

const Jobs = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [departmentList, setDepartmentList] = useState(PRESET_DEPARTMENTS);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('');
  const [type, setType] = useState('');
  const debounceRef = useRef(null);
  const firstLoad = useRef(true);

  const fetchJobs = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search) params.search = search;
      if (department) params.department = department;
      if (type) params.type = type;
      const res = await api.get('/jobs', { params });
      setJobs(res.data.jobs);

      if (firstLoad.current) {
        const fetchedDepts = res.data.jobs.map((j) => j.department).filter(Boolean);
        const merged = Array.from(new Set([...PRESET_DEPARTMENTS, ...fetchedDepts]));
        setDepartmentList(merged);
        firstLoad.current = false;
      }
    } catch (err) {
      setError('Could not load jobs. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchJobs();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Live filter as the person types or changes a dropdown (debounced)
  useEffect(() => {
    if (firstLoad.current) return;
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchJobs();
    }, 400);
    return () => clearTimeout(debounceRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, department, type]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (debounceRef.current) clearTimeout(debounceRef.current);
    fetchJobs();
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-12">
      {/* Personalized Applicant Greeting Banner */}
      {user && user.role === 'applicant' ? (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-6">
          <div>
            <div>
              <span className="font-mono text-xs uppercase tracking-widest text-moss font-semibold">
                APPLICANT PORTAL
              </span>
            </div>
            <h1 className="mt-1.5 font-display text-3xl font-bold text-ink">
              Welcome back, {user.name.split(' ')[0]}! 👋
            </h1>
            <p className="mt-1 text-sm text-slate">
              Explore current openings, apply with your resume, and track your active job applications.
            </p>
          </div>
        </div>
      ) : (
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-moss">Open Roles</p>
          <h1 className="mt-2 font-display text-3xl font-medium text-ink">Current openings</h1>
        </div>
      )}

      {/* Filter Form */}
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          className="field-input sm:max-w-xs"
          placeholder="Search by title, department, location…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select
          className="field-input sm:w-56 cursor-pointer"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="">All departments</option>
          {departmentList.map((d) => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
        <select
          className="field-input sm:w-44 cursor-pointer"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">All types</option>
          <option>Full-time</option>
          <option>Part-time</option>
          <option>Contract</option>
          <option>Internship</option>
          <option>Remote</option>
        </select>
        <button type="submit" className="btn-primary shrink-0">Search</button>
      </form>

      <div className="mt-10">
        {error && (
          <div className="rounded-sm border border-brick/40 bg-brick-soft px-3.5 py-2.5 text-sm text-brick">{error}</div>
        )}
        {loading && <Loader label="Fetching roles" />}
        {!loading && !error && jobs.length === 0 && (
          <div className="ledger-rule py-12 text-center">
            <p className="text-sm text-slate">No roles match your search right now.</p>
          </div>
        )}
        {!loading && jobs.map((job) => <JobCard key={job._id} job={job} />)}
      </div>
    </div>
  );
};

export default Jobs;
