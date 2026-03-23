const mongoose = require('mongoose');

const MarketplaceItemSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Item title is required'],
      trim: true,
    },
    description: String,
    price: {
      type: Number,
      required: [true, 'Price is required'],
    },
    category: {
      type: String,
      default: 'General',
    },
    seller: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    sellerName: String,
    image: String,
    forSale: { type: Boolean, default: true },
    condition: String, // new, like-new, good, fair
    location: String,
  },
  { timestamps: true }
);

// Add indexes
MarketplaceItemSchema.index({ seller: 1, createdAt: -1 }); // Index for user's items
MarketplaceItemSchema.index({ category: 1, createdAt: -1 }); // Index for category browsing
MarketplaceItemSchema.index({ forSale: 1 }); // Index for active listings
MarketplaceItemSchema.index({ price: 1 }); // Index for price-based searches
MarketplaceItemSchema.index({ createdAt: -1 }); // Index for recent items

module.exports = mongoose.model('MarketplaceItem', MarketplaceItemSchema);
