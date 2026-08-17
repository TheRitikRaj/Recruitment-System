const express = require('express');
const router = express.Router();
const { getJobs, getJob, createJob, updateJob, deleteJob, getStats } = require('../controllers/jobController');
const { protect, adminOnly } = require('../middleware/auth');

// Public + optional auth (attach user if token exists) - simplified: use protect only where needed
router.get('/', async (req, res, next) => {
  // Try to identify admin without forcing auth
  const jwt = require('jsonwebtoken');
  const User = require('../models/User');
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer')) {
    try {
      const decoded = jwt.verify(header.split(' ')[1], process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    } catch (e) {
      // ignore invalid token for public listing
    }
  }
  next();
}, getJobs);

router.get('/stats/summary', protect, adminOnly, getStats);
router.get('/:id', getJob);
router.post('/', protect, adminOnly, createJob);
router.put('/:id', protect, adminOnly, updateJob);
router.delete('/:id', protect, adminOnly, deleteJob);

module.exports = router;
