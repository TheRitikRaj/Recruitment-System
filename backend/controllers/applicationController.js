const Application = require('../models/Application');
const Job = require('../models/Job');

// @desc Apply to a job (applicant)
// @route POST /api/applications
const applyToJob = async (req, res) => {
  const {
    jobId,
    fullName,
    email,
    phone,
    address,
    qualification,
    university,
    graduationYear,
    experience,
    skills,
    coverLetter,
  } = req.body;

  if (!jobId) return res.status(400).json({ message: 'jobId is required' });

  const job = await Job.findById(jobId);
  if (!job) return res.status(404).json({ message: 'Job not found' });
  if (job.status !== 'Open') {
    return res.status(400).json({ message: 'This job is no longer accepting applications' });
  }

  const existing = await Application.findOne({ job: jobId, applicant: req.user._id });
  if (existing) {
    return res.status(400).json({ message: 'You have already applied to this job' });
  }

  const resumeUrl = req.file ? `/uploads/resumes/${req.file.filename}` : '';

  const skillsArray = typeof skills === 'string'
    ? skills.split(',').map((s) => s.trim()).filter(Boolean)
    : (Array.isArray(skills) ? skills : []);

  const application = await Application.create({
    job: jobId,
    applicant: req.user._id,
    fullName: fullName || req.user.name,
    email: email || req.user.email,
    phone: phone || req.user.phone || '',
    address: address || '',
    qualification: qualification || '',
    university: university || '',
    graduationYear: graduationYear || '',
    experience: experience || '',
    skills: skillsArray,
    coverLetter: coverLetter || '',
    resumeUrl,
  });

  res.status(201).json({ application });
};

// @desc Get my applications (applicant)
// @route GET /api/applications/mine
const getMyApplications = async (req, res) => {
  const applications = await Application.find({ applicant: req.user._id })
    .populate('job')
    .sort({ createdAt: -1 });
  res.json({ applications });
};

// @desc Get all applications (admin), optional filters
// @route GET /api/applications
const getAllApplications = async (req, res) => {
  const { jobId, status } = req.query;
  const filter = {};
  if (jobId) filter.job = jobId;
  if (status) filter.status = status;
  const applications = await Application.find(filter)
    .populate('job', 'title department location status')
    .populate('applicant', 'name email phone location skills headline resumeUrl')
    .sort({ createdAt: -1 });
  res.json({ applications });
};

// @desc Get single application (admin or owner)
// @route GET /api/applications/:id
const getApplication = async (req, res) => {
  const application = await Application.findById(req.params.id)
    .populate('job')
    .populate('applicant', '-password');
  if (!application) return res.status(404).json({ message: 'Application not found' });

  if (
    req.user.role !== 'admin' &&
    application.applicant._id.toString() !== req.user._id.toString()
  ) {
    return res.status(403).json({ message: 'Not authorized to view this application' });
  }
  res.json({ application });
};

// @desc Update application status / notes (admin)
// @route PUT /api/applications/:id
const updateApplication = async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) return res.status(404).json({ message: 'Application not found' });
  const { status, notes } = req.body;
  if (status) application.status = status;
  if (notes !== undefined) application.notes = notes;
  await application.save();
  res.json({ application });
};

// @desc Withdraw application (applicant, owner only)
// @route DELETE /api/applications/:id
const withdrawApplication = async (req, res) => {
  const application = await Application.findById(req.params.id);
  if (!application) return res.status(404).json({ message: 'Application not found' });
  if (application.applicant.toString() !== req.user._id.toString()) {
    return res.status(403).json({ message: 'Not authorized' });
  }
  await application.deleteOne();
  res.json({ message: 'Application withdrawn' });
};

module.exports = {
  applyToJob,
  getMyApplications,
  getAllApplications,
  getApplication,
  updateApplication,
  withdrawApplication,
};
