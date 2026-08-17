const Job = require('../models/Job');
const Application = require('../models/Application');

// @desc List jobs (public sees only Open, admin sees all)
// @route GET /api/jobs
const getJobs = async (req, res) => {
  const { search, department, type, status } = req.query;
  const filter = {};

  const isAdminView = req.user && req.user.role === 'admin';
  if (!isAdminView) {
    filter.status = 'Open';
  } else if (status) {
    filter.status = status;
  }

  if (department) {
    const key = department.split('&')[0].trim();
    filter.department = { $regex: key, $options: 'i' };
  }
  if (type) filter.type = type;
  if (search) {
    filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { department: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { location: { $regex: search, $options: 'i' } },
    ];
  }

  const jobs = await Job.find(filter).sort({ createdAt: -1 }).populate('postedBy', 'name email');
  res.json({ jobs });
};

// @desc Get single job
// @route GET /api/jobs/:id
const getJob = async (req, res) => {
  const job = await Job.findById(req.params.id).populate('postedBy', 'name email');
  if (!job) return res.status(404).json({ message: 'Job not found' });
  res.json({ job });
};

// @desc Create job (admin)
// @route POST /api/jobs
const createJob = async (req, res) => {
  const job = await Job.create({ ...req.body, postedBy: req.user._id });
  res.status(201).json({ job });
};

// @desc Update job (admin)
// @route PUT /api/jobs/:id
const updateJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  Object.assign(job, req.body);
  await job.save();
  res.json({ job });
};

// @desc Delete job (admin)
// @route DELETE /api/jobs/:id
const deleteJob = async (req, res) => {
  const job = await Job.findById(req.params.id);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  await Application.deleteMany({ job: job._id });
  await job.deleteOne();
  res.json({ message: 'Job removed' });
};

// @desc Admin dashboard stats
// @route GET /api/jobs/stats/summary
const getStats = async (req, res) => {
  const totalJobs = await Job.countDocuments();
  const openJobs = await Job.countDocuments({ status: 'Open' });
  const totalApplications = await Application.countDocuments();
  const hired = await Application.countDocuments({ status: 'Hired' });
  const byStatus = await Application.aggregate([
    { $group: { _id: '$status', count: { $sum: 1 } } },
  ]);
  res.json({ totalJobs, openJobs, totalApplications, hired, byStatus });
};

module.exports = { getJobs, getJob, createJob, updateJob, deleteJob, getStats };
