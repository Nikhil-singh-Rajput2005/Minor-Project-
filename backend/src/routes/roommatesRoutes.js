const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const User = require('../models/User');

// Calculate match score between two users
const calculateMatchScore = (user1Prefs, user2Prefs) => {
  let score = 50;
  if (user1Prefs && user2Prefs) {
    if (user1Prefs.budget === user2Prefs.budget) score += 20;
    if (user1Prefs.gender === user2Prefs.gender) score += 15;
    score += 15; // Base compatibility
  }
  return Math.min(100, Math.max(10, score));
};

// GET all roommate profiles
router.get('/profiles', async (req, res) => {
  try {
    const profiles = await User.find().select('-password').limit(30);
    res.status(200).json({ success: true, profiles });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET matching roommates
router.get('/matches', protect, async (req, res) => {
  try {
    const currentUser = await User.findById(req.user._id);
    if (!currentUser) return res.status(404).json({ success: false, message: 'User not found' });

    const potentialMatches = await User.find({ _id: { $ne: req.user._id } }).limit(20);

    const matches = potentialMatches.map(user => ({
      ...user.toObject(),
      matchScore: calculateMatchScore(currentUser.roommatePreferences, user.roommatePreferences)
    })).sort((a, b) => b.matchScore - a.matchScore);

    res.status(200).json({ success: true, matches });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ADD to favorites
router.post('/:id/favorite', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user.favorites) user.favorites = [];

    if (!user.favorites.includes(req.params.id)) {
      user.favorites.push(req.params.id);
      await user.save();
    }

    res.status(200).json({ success: true, message: 'Added to favorites' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// REMOVE from favorites
router.post('/:id/unfavorite', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.favorites) {
      user.favorites = user.favorites.filter(id => id.toString() !== req.params.id);
      await user.save();
    }

    res.status(200).json({ success: true, message: 'Removed from favorites' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET favorites
router.get('/favorites', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('favorites', 'name email roommatePreferences');
    res.status(200).json({ success: true, favorites: user.favorites || [] });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// SAVE preferences
router.post('/preferences', protect, async (req, res) => {
  try {
    const { budget, cleanliness, socializing, quietHours, gender } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      {
        roommatePreferences: { budget, cleanliness, socializing, quietHours, gender }
      },
      { new: true }
    );
    res.status(200).json({ success: true, message: 'Preferences saved', preferences: user.roommatePreferences });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
