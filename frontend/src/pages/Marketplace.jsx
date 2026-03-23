import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { containerVariants, itemVariants, cardVariants, pageContainerVariants, modalVariants, backdropVariants, inputVariants } from '../utils/animations';

const Marketplace = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();

  // Initial marketplace items
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all');
  const [conditionFilter, setConditionFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const initialItems = [
    {
      id: 1,
      title: 'CLRS Algorithms - Used',
      desc: 'Paperback, well-kept with notes in margin. Great condition.',
      price: 350,
      sellerId: 102,
      sellerName: 'Mike Chen',
      category: 'Books',
      condition: 'Good',
      image: '📕',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 2,
      title: 'Laptop Charger (HP)',
      desc: 'Genuine HP charger for Pavilion series. Works perfectly.',
      price: 650,
      sellerId: 103,
      sellerName: 'Emma Wilson',
      category: 'Electronics',
      condition: 'Good',
      image: '🔌',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 3,
      title: 'Study Table (Wooden)',
      desc: 'Compact, single-person study table — perfect for dorm rooms.',
      price: 1200,
      sellerId: 101,
      sellerName: 'Sarah Johnson',
      category: 'Furniture',
      condition: 'Fair',
      image: '🪑',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 4,
      title: 'Physics Textbook',
      desc: 'NCERT Physics part 1 & 2, minimal highlighting. Perfect for JEE prep.',
      price: 280,
      sellerId: 104,
      sellerName: 'Ravi Kumar',
      category: 'Books',
      condition: 'New',
      image: '📚',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 5,
      title: 'Mechanical Keyboard',
      desc: 'RGB mechanical keyboard, cherry MX switches. Excellent for gaming & typing.',
      price: 2500,
      sellerId: 105,
      sellerName: 'Alex Foster',
      category: 'Electronics',
      condition: 'Good',
      image: '⌨️',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
  ];

  const [items, setItems] = useState(initialItems);
  const [showAddItem, setShowAddItem] = useState(false);
  const [itemForm, setItemForm] = useState({ title: '', desc: '', price: 0, category: '', condition: 'Good' });
  const [messageModal, setMessageModal] = useState({ open: false, sellerId: null, sellerName: '', text: '' });

  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-white text-gray-900',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border-gray-200',
    text: isDark ? 'text-white' : 'text-gray-900',
    secondaryText: isDark ? 'text-gray-300' : 'text-gray-600',
    input: isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300',
  }), [isDark]);

  const uniqueCategories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

  const matchesPrice = (price) => {
    if (priceFilter === 'all') return true;
    if (priceFilter === 'under500') return price < 500;
    if (priceFilter === '500-1000') return price >= 500 && price <= 1000;
    if (priceFilter === '1000plus') return price > 1000;
    return true;
  };

  const filteredItems = items
    .filter(i => categoryFilter === 'All' || i.category === categoryFilter)
    .filter(i => conditionFilter === 'All' || i.condition === conditionFilter)
    .filter(i => matchesPrice(i.price))
    .filter(i => !searchQuery.trim() || (i.title + ' ' + i.desc).toLowerCase().includes(searchQuery.toLowerCase()));

  const openAddItem = () => {
    setItemForm({ title: '', desc: '', price: 0, category: '', condition: 'Good' });
    setShowAddItem(true);
  };

  const closeAddItem = () => {
    setShowAddItem(false);
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setItemForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const submitItem = (e) => {
    e.preventDefault();
    if (!itemForm.title.trim()) return alert('Title is required');
    const newItem = {
      id: Date.now(),
      title: itemForm.title,
      desc: itemForm.desc,
      price: itemForm.price,
      sellerId: user?.id ?? 999,
      sellerName: user?.name ?? 'You',
      category: itemForm.category || 'Misc',
      condition: itemForm.condition,
      image: '📦',
      forSale: true,
      createdAt: new Date().toISOString(),
    };
    setItems(prev => [newItem, ...prev]);
    closeAddItem();
    alert('Item posted successfully!');
  };

  const buyItem = (id) => {
    const item = items.find(i => i.id === id);
    if (!item || !item.forSale) return;
    if (confirm(`Buy "${item.title}" for ₹${item.price}?`)) {
      setItems(prev => prev.map(i => i.id === id ? { ...i, forSale: false } : i));
      alert('Purchase successful!');
    }
  };

  const removeItem = (id) => {
    if (confirm('Remove this item?')) {
      setItems(prev => prev.filter(i => i.id !== id));
    }
  };

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <motion.div
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={pageContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-6">
          <h1 className={`text-4xl font-bold ${themeClasses.text} mb-2`}>Marketplace</h1>
          <p className={`${themeClasses.secondaryText} text-lg`}>
            Buy, sell, or exchange campus items — books, electronics, furniture, and more.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div variants={cardVariants} className={`${themeClasses.card} rounded-xl shadow-lg p-6 mb-6`}>
          <div className="space-y-4">
            <motion.input
              variants={inputVariants}
              type="text"
              placeholder="Search items..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none ${themeClasses.input}`}
            />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className={`p-2 border rounded-lg ${themeClasses.input}`}>
                {uniqueCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select value={conditionFilter} onChange={(e) => setConditionFilter(e.target.value)} className={`p-2 border rounded-lg ${themeClasses.input}`}>
                <option value="All">All Conditions</option>
                <option value="New">New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>
              <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)} className={`p-2 border rounded-lg ${themeClasses.input}`}>
                <option value="all">All Prices</option>
                <option value="under500">Under ₹500</option>
                <option value="500-1000">₹500 - ₹1000</option>
                <option value="1000plus">₹1000+</option>
              </select>
              <motion.button
                onClick={openAddItem}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
              >
                Post Item
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Items Grid */}
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={containerVariants}>
          <AnimatePresence>
            {filteredItems.map((item, idx) => (
              <motion.div key={item.id} variants={cardVariants} whileHover={{ y: -8 }} className={`${themeClasses.card} rounded-xl overflow-hidden`}>
                <div className="h-36 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-5xl">{item.image}</div>
                <div className="p-6">
                  <h3 className={`text-xl font-semibold ${themeClasses.text} mb-2`}>{item.title}</h3>
                  <p className={`text-sm ${themeClasses.secondaryText} mb-4`}>{item.desc}</p>
                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className={`text-xs ${themeClasses.secondaryText}`}>{item.sellerName}</p>
                    </div>
                    <p className={`text-2xl font-bold text-indigo-600`}>₹{item.price}</p>
                  </div>
                  <div className="flex gap-2">
                    {item.forSale && item.sellerId !== (user?.id ?? 999) && (
                      <motion.button onClick={() => buyItem(item.id)} whileHover={{ scale: 1.05 }} className="flex-1 px-3 py-2 bg-green-600 text-white rounded-lg font-medium">
                        Buy
                      </motion.button>
                    )}
                    {item.sellerId === (user?.id ?? 999) && (
                      <motion.button onClick={() => removeItem(item.id)} whileHover={{ scale: 1.05 }} className="flex-1 px-3 py-2 bg-red-600 text-white rounded-lg font-medium">
                        Remove
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Add Item Modal */}
      <AnimatePresence>
        {showAddItem && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/40" onClick={closeAddItem} />
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <motion.form onSubmit={submitItem} className={`relative ${themeClasses.card} w-full max-w-lg rounded-xl shadow-lg p-6 z-10 pointer-events-auto`}>
                <h3 className="text-lg font-semibold mb-4">Post an Item</h3>
                <input type="text" placeholder="Title" name="title" value={itemForm.title} onChange={handleFormChange} className={`w-full p-2 border rounded-md mb-3 ${themeClasses.input}`} />
                <textarea placeholder="Description" name="desc" value={itemForm.desc} onChange={handleFormChange} className={`w-full p-2 border rounded-md mb-3 ${themeClasses.input}`} />
                <input type="number" placeholder="Price" name="price" value={itemForm.price} onChange={handleFormChange} className={`w-full p-2 border rounded-md mb-3 ${themeClasses.input}`} />
                <input type="text" placeholder="Category" name="category" value={itemForm.category} onChange={handleFormChange} className={`w-full p-2 border rounded-md mb-3 ${themeClasses.input}`} />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={closeAddItem} className="px-3 py-2 border rounded-md">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Post</button>
                </div>
              </motion.form>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Marketplace;