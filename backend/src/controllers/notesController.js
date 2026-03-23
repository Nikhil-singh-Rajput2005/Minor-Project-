const Note = require('../models/Note');
const User = require('../models/User');

exports.getAllNotes = async (req, res) => {
  try {
    const { subject, forSale } = req.query;
    let filter = {};

    if (subject) filter.subject = subject;
    if (forSale === 'true') filter.forSale = true;

    const notes = await Note.find(filter)
      .populate('seller', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, notes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createNote = async (req, res) => {
  try {
    const { title, subject, content, price, forSale } = req.body;
    const user = await User.findById(req.user.id);

    if (!title) {
      return res.status(400).json({ success: false, message: 'Title is required' });
    }

    const note = new Note({
      title,
      subject: subject || 'General',
      content: content || '',
      price: price || 0,
      forSale: forSale !== false,
      seller: req.user.id,
      sellerName: user?.name || 'Anonymous',
    });

    await note.save();
    res.status(201).json({ success: true, note });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getNoteById = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id).populate('seller', 'name email');
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });

    res.json({ success: true, note });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });

    if (note.seller.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    Object.assign(note, req.body);
    await note.save();
    res.json({ success: true, note });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteNote = async (req, res) => {
  try {
    const note = await Note.findById(req.params.id);
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });

    if (note.seller.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    await Note.deleteOne({ _id: req.params.id });
    res.json({ success: true, message: 'Note deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.downloadNote = async (req, res) => {
  try {
    const note = await Note.findByIdAndUpdate(
      req.params.id,
      { $inc: { downloads: 1 } },
      { new: true }
    );
    if (!note) return res.status(404).json({ success: false, message: 'Note not found' });

    res.json({ success: true, message: 'Download counted', note });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
