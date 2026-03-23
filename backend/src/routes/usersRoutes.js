const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');

router.get('/me', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET user by ID
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE user profile
router.put('/me', protect, async (req, res) => {
  try {
    const { name, email, bio, interests } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, email, bio, interests },
      { new: true }
    ).select('-password');
    res.status(200).json({ success: true, message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE user settings
router.put('/:id/settings', protect, async (req, res) => {
  try {
    const { notifications, privacy } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { settings: { notifications, privacy } },
      { new: true }
    ).select('-password');
    res.status(200).json({ success: true, message: 'Settings updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE roommate preferences
router.put('/:id/roommate-preferences', protect, async (req, res) => {
  try {
    const { budget, cleanliness, socializing, quietHours, gender } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        roommatePreferences: { budget, cleanliness, socializing, quietHours, gender }
      },
      { new: true }
    ).select('-password');
    res.status(200).json({ success: true, message: 'Preferences updated', user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET all users (for discovery)
router.get('/discover/all', async (req, res) => {
  try {
    const users = await User.find().select('-password').limit(20);
    res.status(200).json({ success: true, users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
