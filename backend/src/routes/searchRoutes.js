const express = require('express');
const router = express.Router();
const Post = require('../models/Post');
const Event = require('../models/Event');
const Note = require('../models/Note');
const MarketplaceItem = require('../models/MarketplaceItem');
const Group = require('../models/Group');

// GLOBAL search across all content
router.get('/', async (req, res) => {
  try {
    const { q, type } = req.query;

    if (!q || q.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Search query required' });
    }

    const searchRegex = new RegExp(q, 'i');
    const results = [];

    // Search in Posts
    if (!type || type.includes('posts')) {
      const posts = await Post.find({
        $or: [
          { content: searchRegex },
          { author: searchRegex }
        ]
      }).limit(10);
      results.push(...posts.map(p => ({ ...p.toObject(), resultType: 'post' })));
    }

    // Search in Events
    if (!type || type.includes('events')) {
      const events = await Event.find({
        $or: [
          { title: searchRegex },
          { description: searchRegex },
          { location: searchRegex }
        ]
      }).limit(10);
      results.push(...events.map(e => ({ ...e.toObject(), resultType: 'event' })));
    }

    // Search in Notes
    if (!type || type.includes('notes')) {
      const notes = await Note.find({
        $or: [
          { title: searchRegex },
          { description: searchRegex }
        ]
      }).limit(10);
      results.push(...notes.map(n => ({ ...n.toObject(), resultType: 'note' })));
    }

    // Search in Marketplace
    if (!type || type.includes('marketplace')) {
      const items = await MarketplaceItem.find({
        $or: [
          { title: searchRegex },
          { description: searchRegex },
          { category: searchRegex }
        ]
      }).limit(10);
      results.push(...items.map(i => ({ ...i.toObject(), resultType: 'item' })));
    }

    // Search in Groups
    if (!type || type.includes('groups')) {
      const groups = await Group.find({
        $or: [
          { name: searchRegex },
          { description: searchRegex },
          { category: searchRegex }
        ]
      }).limit(10);
      results.push(...groups.map(g => ({ ...g.toObject(), resultType: 'group' })));
    }

    res.status(200).json({ success: true, results, count: results.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ADVANCED search with filters
router.get('/advanced', async (req, res) => {
  try {
    const { q, type, category, minPrice, maxPrice, sortBy } = req.query;

    if (!q || q.trim().length === 0) {
      return res.status(400).json({ success: false, message: 'Search query required' });
    }

    const searchRegex = new RegExp(q, 'i');
    let results = [];

    // Search with category filter
    if (type === 'marketplace') {
      let query = {
        $or: [
          { title: searchRegex },
          { description: searchRegex }
        ]
      };

      if (category) query.category = category;
      if (minPrice || maxPrice) {
        query.price = {};
        if (minPrice) query.price.$gte = Number(minPrice);
        if (maxPrice) query.price.$lte = Number(maxPrice);
      }

      results = await MarketplaceItem.find(query).limit(20);
    } else {
      // Default search
      const posts = await Post.find({
        $or: [
          { content: searchRegex },
          { author: searchRegex }
        ]
      }).limit(10);
      results.push(...posts);
    }

    // Apply sorting
    if (sortBy === 'date') {
      results.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'price_low') {
      results.sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === 'price_high') {
      results.sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    res.status(200).json({ success: true, results, count: results.length });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// TRENDING/POPULAR search
router.get('/trending', async (req, res) => {
  try {
    const posts = await Post.find().limit(10).sort({ likes: -1 });
    const events = await Event.find().limit(10).sort({ attendees: -1 });
    const items = await MarketplaceItem.find().limit(10).sort({ createdAt: -1 });

    const trending = {
      posts: posts.map(p => ({ ...p.toObject(), resultType: 'post' })),
      events: events.map(e => ({ ...e.toObject(), resultType: 'event' })),
      items: items.map(i => ({ ...i.toObject(), resultType: 'item' }))
    };

    res.status(200).json({ success: true, trending });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;
