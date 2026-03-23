const mongoose = require('mongoose');

const EventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Event title is required'],
      trim: true,
    },
    description: String,
    date: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    location: String,
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    organizerName: String,
    attendees: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
      },
    ],
    image: String,
    category: String,
    capacity: Number,
  },
  { timestamps: true }
);

// Add indexes
EventSchema.index({ organizer: 1, createdAt: -1 }); // Index for user's events
EventSchema.index({ date: 1 }); // Index for upcoming events
EventSchema.index({ category: 1 }); // Index for category filtering
EventSchema.index({ createdAt: -1 }); // Index for recent events

module.exports = mongoose.model('Event', EventSchema);
