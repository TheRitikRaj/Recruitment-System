const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc Register new user (applicant by default)
// @route POST /api/auth/register
const register = async (req, res) => {
  const { name, email, password, phone, location, headline, skills } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Name, email and password are required' });
  }
  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    return res.status(400).json({ message: 'An account with this email already exists' });
  }
  const skillsArray = typeof skills === 'string'
    ? skills.split(',').map((s) => s.trim()).filter(Boolean)
    : (Array.isArray(skills) ? skills : []);

  const user = await User.create({
    name,
    email,
    password,
    phone: phone || '',
    location: location || '',
    headline: headline || '',
    skills: skillsArray,
    role: 'applicant',
  });
  res.status(201).json({
    user: user.toSafeObject(),
    token: generateToken(user._id, user.role),
  });
};

// @desc Login
// @route POST /api/auth/login
const login = async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }
  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }
  res.json({
    user: user.toSafeObject(),
    token: generateToken(user._id, user.role),
  });
};

// @desc Get current user profile
// @route GET /api/auth/me
const getMe = async (req, res) => {
  res.json({ user: req.user.toSafeObject ? req.user.toSafeObject() : req.user });
};

// @desc Update profile
// @route PUT /api/auth/me
const updateMe = async (req, res) => {
  const fields = ['name', 'email', 'phone', 'headline', 'location', 'skills', 'resumeUrl'];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) req.user[f] = req.body[f];
  });
  if (req.body.password && req.body.password.trim().length >= 6) {
    req.user.password = req.body.password;
  }
  await req.user.save();
  res.json({ user: req.user.toSafeObject() });
};

module.exports = { register, login, getMe, updateMe };
