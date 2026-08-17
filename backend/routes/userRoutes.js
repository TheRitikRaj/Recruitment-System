const express = require('express');
const router = express.Router();
const { getApplicants, getApplicant } = require('../controllers/userController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/applicants', protect, adminOnly, getApplicants);
router.get('/applicants/:id', protect, adminOnly, getApplicant);

module.exports = router;
