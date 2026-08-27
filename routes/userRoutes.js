const express = require('express');
const router = express.Router();
const { getWorkers, updateProfile } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.get('/workers', protect, getWorkers);
router.put('/profile', protect, updateProfile);

module.exports = router;
