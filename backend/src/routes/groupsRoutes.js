const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const Group = require('../models/Group');

// GET all groups
router.get('/all', async (req, res) => {
  try {
    const groups = await Group.find().populate('creator', 'name email').limit(50);
    res.status(200).json({ success: true, groups });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET group by ID
router.get('/:id', async (req, res) => {
  try {
    const group = await Group.findById(req.params.id).populate('members', 'name email');
    if (!group) return res.status(404).json({ success: false, message: 'Group not found' });
    res.status(200).json({ success: true, group });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// CREATE group
router.post('/', protect, async (req, res) => {
  try {
    const { name, description, category, image } = req.body;
    const group = new Group({
      name,
      description,
      category,
      image,
      creator: req.user._id,
      members: [req.user._id]
    });
    await group.save();
    res.status(201).json({ success: true, message: 'Group created', group });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// JOIN group
router.post('/:id/join', protect, async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ success: false, message: 'Group not found' });

    if (group.members.includes(req.user._id)) {
      return res.status(400).json({ success: false, message: 'Already a member' });
    }

    group.members.push(req.user._id);
    await group.save();
    res.status(200).json({ success: true, message: 'Joined group', group });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// LEAVE group
router.post('/:id/leave', protect, async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ success: false, message: 'Group not found' });

    group.members = group.members.filter(id => id.toString() !== req.user._id.toString());
    await group.save();
    res.status(200).json({ success: true, message: 'Left group', group });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// UPDATE group (only creator)
router.put('/:id', protect, async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ success: false, message: 'Group not found' });
    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    const { name, description, category, image } = req.body;
    group.name = name || group.name;
    group.description = description || group.description;
    group.category = category || group.category;
    group.image = image || group.image;

    await group.save();
    res.status(200).json({ success: true, message: 'Group updated', group });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// DELETE group (only creator)
router.delete('/:id', protect, async (req, res) => {
  try {
    const group = await Group.findById(req.params.id);
    if (!group) return res.status(404).json({ success: false, message: 'Group not found' });
    if (group.creator.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await Group.findByIdAndDelete(req.params.id);
    res.status(200).json({ success: true, message: 'Group deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
