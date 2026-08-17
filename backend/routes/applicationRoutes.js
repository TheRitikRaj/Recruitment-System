const express = require('express');
const router = express.Router();
const {
  applyToJob,
  getMyApplications,
  getAllApplications,
  getApplication,
  updateApplication,
  withdrawApplication,
} = require('../controllers/applicationController');
const { protect, adminOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.post('/', protect, upload.single('resume'), applyToJob);
router.get('/mine', protect, getMyApplications);
router.get('/', protect, adminOnly, getAllApplications);
router.get('/:id', protect, getApplication);
router.put('/:id', protect, adminOnly, updateApplication);
router.delete('/:id', protect, withdrawApplication);

module.exports = router;
