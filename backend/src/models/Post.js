const mongoose = require('mongoose');

const PostSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [1, 'Title cannot be empty'],
    },
    content: {
      type: String,
      required: [true, 'Content is required'],
      trim: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    authorName: String,
    likes: {
      type: Number,
      default: 0,
    },
    comments: [
      {
        userId: mongoose.Schema.Types.ObjectId,
        userName: String,
        text: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
    image: String,
    tags: [String],
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Add indexes
PostSchema.index({ author: 1, createdAt: -1 }); // Index for user's posts timeline
PostSchema.index({ createdAt: -1 }); // Index for global feed
PostSchema.index({ tags: 1 }); // Index for tag-based searches
PostSchema.index({ isPublished: 1 }); // Index for published status queries

module.exports = mongoose.model('Post', PostSchema);
