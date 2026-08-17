import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api/axios';
import Loader from '../../components/Loader';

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

const emptyJob = {
  title: '',
  department: 'Engineering & Tech',
  location: '',
  type: 'Full-time',
  experienceLevel: 'Entry',
  salaryMin: '',
  salaryMax: '',
  description: '',
  responsibilities: '',
  requirements: '',
  status: 'Open',
};

const JobForm = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyJob);
  const [departmentSelect, setDepartmentSelect] = useState('Engineering & Tech');
  const [isCustomDept, setIsCustomDept] = useState(false);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEdit) return;
    api.get(`/jobs/${id}`).then((res) => {
      const j = res.data.job;
      const dept = j.department || '';
      if (PRESET_DEPARTMENTS.includes(dept)) {
        setDepartmentSelect(dept);
        setIsCustomDept(false);
      } else {
        setDepartmentSelect('Custom');
        setIsCustomDept(true);
      }
      setForm({
        ...j,
        responsibilities: (j.responsibilities || []).join('\n'),
        requirements: (j.requirements || []).join('\n'),
      });
      setLoading(false);
    });
  }, [id, isEdit]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleDepartmentSelectChange = (e) => {
    const val = e.target.value;
    setDepartmentSelect(val);
    if (val === 'Custom') {
      setIsCustomDept(true);
      setForm({ ...form, department: '' });
    } else {
      setIsCustomDept(false);
      setForm({ ...form, department: val });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.department || !form.department.trim()) {
      setError('Please select or specify a department.');
      return;
    }

    setSaving(true);
    const payload = {
      ...form,
      salaryMin: Number(form.salaryMin) || 0,
      salaryMax: Number(form.salaryMax) || 0,
      responsibilities: form.responsibilities.split('\n').map((s) => s.trim()).filter(Boolean),
      requirements: form.requirements.split('\n').map((s) => s.trim()).filter(Boolean),
    };

    try {
      if (isEdit) {
        await api.put(`/jobs/${id}`, payload);
      } else {
        await api.post('/jobs', payload);
      }
      navigate('/admin/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save job post.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <Loader label="Loading job" />;

  return (
    <div>
      <h2 className="font-display text-xl font-medium text-ink">{isEdit ? 'Edit job post' : 'New job post'}</h2>

      <form onSubmit={handleSubmit} className="mt-6 max-w-2xl space-y-5">
        {error && <div className="rounded-sm border border-brick/40 bg-brick-soft px-3.5 py-2.5 text-sm text-brick">{error}</div>}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="field-label">Job title</label>
            <input name="title" required className="field-input" value={form.title} onChange={handleChange} placeholder="e.g. Senior Full Stack Developer" />
          </div>

          {/* Department Select Dropdown + Custom Input */}
          <div>
            <label className="field-label">Department</label>
            <select
              className="field-input cursor-pointer"
              value={departmentSelect}
              onChange={handleDepartmentSelectChange}
            >
              {PRESET_DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
              <option value="Custom">+ Custom Department...</option>
            </select>

            {isCustomDept && (
              <input
                name="department"
                required
                className="field-input mt-2"
                value={form.department}
                onChange={handleChange}
                placeholder="Enter custom department name (e.g. Quality Assurance)"
              />
            )}
          </div>

          <div>
            <label className="field-label">Location</label>
            <input name="location" required className="field-input" value={form.location} onChange={handleChange} placeholder="e.g. Remote, Jaipur, Mumbai" />
          </div>

          <div>
            <label className="field-label">Employment type</label>
            <select name="type" className="field-input cursor-pointer" value={form.type} onChange={handleChange}>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
              <option>Remote</option>
            </select>
          </div>

          <div>
            <label className="field-label">Experience level</label>
            <select name="experienceLevel" className="field-input cursor-pointer" value={form.experienceLevel} onChange={handleChange}>
              <option>Entry</option>
              <option>Mid</option>
              <option>Senior</option>
              <option>Lead</option>
            </select>
          </div>

          <div>
            <label className="field-label">Status</label>
            <select name="status" className="field-input cursor-pointer" value={form.status} onChange={handleChange}>
              <option>Open</option>
              <option>Closed</option>
              <option>Draft</option>
            </select>
          </div>

          <div>
            <label className="field-label">Salary min (₹/yr)</label>
            <input name="salaryMin" type="number" min="0" className="field-input" value={form.salaryMin} onChange={handleChange} placeholder="e.g. 700000" />
          </div>

          <div>
            <label className="field-label">Salary max (₹/yr)</label>
            <input name="salaryMax" type="number" min="0" className="field-input" value={form.salaryMax} onChange={handleChange} placeholder="e.g. 1200000" />
          </div>
        </div>

        <div>
          <label className="field-label">Description</label>
          <textarea name="description" required rows={4} className="field-input" value={form.description} onChange={handleChange} placeholder="Describe the role responsibilities and team context..." />
        </div>

        <div>
          <label className="field-label">Responsibilities (one per line)</label>
          <textarea name="responsibilities" rows={4} className="field-input" value={form.responsibilities} onChange={handleChange} placeholder="Design & develop scalable features&#10;Collaborate with design team&#10;Write clean unit tests" />
        </div>

        <div>
          <label className="field-label">Requirements (one per line)</label>
          <textarea name="requirements" rows={4} className="field-input" value={form.requirements} onChange={handleChange} placeholder="3+ years of React & Node.js experience&#10;Strong understanding of REST APIs&#10;Good communication skills" />
        </div>

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={saving} className="btn-primary">
            {saving ? 'Saving…' : isEdit ? 'Save changes' : 'Publish job'}
          </button>
          <button type="button" onClick={() => navigate('/admin/jobs')} className="btn-secondary">Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default JobForm;
