const MarketplaceItem = require('../models/MarketplaceItem');
const User = require('../models/User');

exports.getAllItems = async (req, res) => {
  try {
    const { category, forSale } = req.query;
    let filter = {};

    if (category && category !== 'All') filter.category = category;
    if (forSale === 'true') filter.forSale = true;

    const items = await MarketplaceItem.find(filter)
      .populate('seller', 'name email')
      .sort({ createdAt: -1 })
      .limit(50);

    res.json({ success: true, items });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createItem = async (req, res) => {
  try {
    const { title, description, price, category, condition, location, image } = req.body;
    const user = await User.findById(req.user.id);

    if (!title || !price) {
      return res.status(400).json({ success: false, message: 'Title and price required' });
    }

    const item = new MarketplaceItem({
      title,
      description: description || '',
      price,
      category: category || 'General',
      condition: condition || 'good',
      location: location || '',
      image: image || '',
      seller: req.user.id,
      sellerName: user?.name || 'Anonymous',
      forSale: true,
    });

    await item.save();
    res.status(201).json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getItemById = async (req, res) => {
  try {
    const item = await MarketplaceItem.findById(req.params.id).populate('seller', 'name email phone');
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const item = await MarketplaceItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    if (item.seller.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    Object.assign(item, req.body);
    await item.save();
    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteItem = async (req, res) => {
  try {
    const item = await MarketplaceItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    if (item.seller.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    await MarketplaceItem.deleteOne({ _id: req.params.id });
    res.json({ success: true, message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.toggleItemForSale = async (req, res) => {
  try {
    const item = await MarketplaceItem.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: 'Item not found' });

    if (item.seller.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }

    item.forSale = !item.forSale;
    await item.save();
    res.json({ success: true, item });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
