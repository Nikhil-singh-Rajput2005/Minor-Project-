const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Note title is required'],
      trim: true,
    },
    subject: String,
    content: String,
    price: {
      type: Number,
      default: 0,
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sellerName: String,
    forSale: Boolean,
    downloads: {
      type: Number,
      default: 0,
    },
    fileUrl: String,
  },
  { timestamps: true }
);

// Add indexes
NoteSchema.index({ seller: 1, createdAt: -1 }); // Index for user's notes
NoteSchema.index({ subject: 1 }); // Index for subject filtering
NoteSchema.index({ forSale: 1, createdAt: -1 }); // Index for marketplace
NoteSchema.index({ createdAt: -1 }); // Index for recent notes

module.exports = mongoose.model('Note', NoteSchema);
