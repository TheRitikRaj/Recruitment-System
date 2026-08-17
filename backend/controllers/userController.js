const User = require('../models/User');
const Application = require('../models/Application');

// @desc List all applicants (admin)
// @route GET /api/users/applicants
const getApplicants = async (req, res) => {
  const applicants = await User.find({ role: 'applicant' }).select('-password').sort({ createdAt: -1 });
  const withCounts = await Promise.all(
    applicants.map(async (a) => {
      const applicationCount = await Application.countDocuments({ applicant: a._id });
      return { ...a.toObject(), applicationCount };
    })
  );
  res.json({ applicants: withCounts });
};

// @desc Get single applicant with application history (admin)
// @route GET /api/users/applicants/:id
const getApplicant = async (req, res) => {
  const applicant = await User.findOne({ _id: req.params.id, role: 'applicant' }).select('-password');
  if (!applicant) return res.status(404).json({ message: 'Applicant not found' });
  const applications = await Application.find({ applicant: applicant._id }).populate('job', 'title department status');
  res.json({ applicant, applications });
};

module.exports = { getApplicants, getApplicant };
