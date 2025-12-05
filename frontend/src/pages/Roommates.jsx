import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Marketplace = () => {
  const { user } = useAuth();

  // UI Filters / search
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [priceFilter, setPriceFilter] = useState('all'); // all | under500 | 500-1000 | 1000plus
  const [conditionFilter, setConditionFilter] = useState('All'); // All | New | Good | Fair
  const [searchQuery, setSearchQuery] = useState('');

  // sample items (sellerId maps to user id used in project mock)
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
      image: '',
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
      image: '',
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
      image: '',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
    {
      id: 4,
      title: 'Crazy Fun Stickers',
      desc: 'Pack of 25 decorative stickers — dorm friendly.',
      price: 50,
      sellerId: 104,
      sellerName: 'Ravi Kumar',
      category: 'Misc',
      condition: 'New',
      image: '',
      forSale: true,
      createdAt: new Date().toISOString(),
    },
  ];

  const [items, setItems] = useState(initialItems);
  const [showAddItem, setShowAddItem] = useState(false);
  const [itemForm, setItemForm] = useState({ title: '', desc: '', price: 0, category: '', condition: 'Good', image: '' });

  // Simple message UI to simulate contacting a seller
  const [messageModal, setMessageModal] = useState({ open: false, sellerId: null, sellerName: '', text: '' });
  const [messages, setMessages] = useState({}); // { sellerId: [ { from, text, time } ] }

  useEffect(() => {
    // ensure categories list updates when new items are added
  }, [items]);

  const uniqueCategories = ['All', ...Array.from(new Set(items.map(i => i.category)))];

  // Filters & Search
  const matchesPriceFilter = (price) => {
    if (priceFilter === 'all') return true;
    if (priceFilter === 'under500') return price < 500;
    if (priceFilter === '500-1000') return price >= 500 && price <= 1000;
    if (priceFilter === '1000plus') return price > 1000;
    return true;
  };

  const filteredItems = items
    .filter(i => (categoryFilter === 'All' ? true : i.category === categoryFilter))
    .filter(i => (conditionFilter === 'All' ? true : i.condition === conditionFilter))
    .filter(i => matchesPriceFilter(i.price))
    .filter(i => !searchQuery.trim() ? true : (i.title + ' ' + i.desc + ' ' + i.category + ' ' + i.sellerName).toLowerCase().includes(searchQuery.trim().toLowerCase()));

  // Add item modal helpers
  const openAddItem = () => {
    setItemForm({ title: '', desc: '', price: 0, category: '', condition: 'Good', image: '' });
    setShowAddItem(true);
  };

  const closeAddItem = () => { setShowAddItem(false); setItemForm({ title: '', desc: '', price: 0, category: '', condition: 'Good', image: '' }); };

  const handleItemFormChange = (e) => {
    const { name, value } = e.target;
    setItemForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const submitAddItem = (e) => {
    e?.preventDefault?.();
    if (!itemForm.title.trim()) return alert('Title required');
    const newItem = {
      id: Date.now(),
      title: itemForm.title.trim(),
      desc: itemForm.desc.trim() || 'No details provided',
      price: itemForm.price || 0,
      sellerId: user?.id ?? 999,
      sellerName: user?.name ?? 'You',
      category: itemForm.category || 'Misc',
      condition: itemForm.condition || 'Good',
      image: itemForm.image || '',
      forSale: (itemForm.price || 0) >= 0,
      createdAt: new Date().toISOString(),
    };
    setItems(prev => [newItem, ...prev]);
    closeAddItem();
  };

  // Buying logic
  const buyItem = (id) => {
    const item = items.find(i => i.id === id);
    if (!item) return;
    if (item.sellerId === (user?.id ?? 999)) return alert('You are the seller. Cannot buy your own item.');
    if (!item.forSale) return alert('Item is not for sale currently.');
    if (!confirm(`Buy "${item.title}" for ₹${item.price}?`)) return;
    setItems(prev => prev.map(i => i.id === id ? { ...i, forSale: false, soldTo: user?.id ?? 999 } : i));
    alert('Purchase successful. Contact the seller to arrange pickup/delivery.');
  };

  const removeItem = (id) => {
    if (!confirm('Remove this item?')) return;
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const toggleListing = (id) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, forSale: !i.forSale } : i));
  };

  // Messaging simulation
  const openMessageModal = (sellerId, sellerName) => {
    setMessageModal({ open: true, sellerId, sellerName, text: '' });
    setMessages(prev => ({ ...prev, [sellerId]: prev[sellerId] || [] }));
  };

  const closeMessageModal = () => setMessageModal({ open: false, sellerId: null, sellerName: '', text: '' });

  const sendMessage = () => {
    const { sellerId, text } = messageModal;
    if (!text.trim()) return;
    const msg = { from: user?.name ?? 'You', text: text.trim(), time: new Date().toLocaleTimeString() };
    setMessages(prev => ({ ...prev, [sellerId]: [...(prev[sellerId] || []), msg] }));
    setMessageModal(prev => ({ ...prev, text: '' }));
    alert('Message sent to seller.');
    // You could also open chat window here using app's chat system if present.
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Marketplace</h1>
          <p className="text-gray-600 text-lg">
            Buy, sell, or exchange campus items — books, electronics, furniture, and more. Safe and student-first.
          </p>
        </motion.div>

        {/* Search / Controls */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="flex-1 w-full">
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search items, categories or sellers..." className="w-full p-2 border border-gray-300 rounded-lg" />
            </div>

            <div className="flex gap-3 items-center">
              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="p-2 border rounded-lg">
                {uniqueCategories.map(c => <option key={c} value={c}>{c}</option>)}
              </select>

              <select value={conditionFilter} onChange={(e) => setConditionFilter(e.target.value)} className="p-2 border rounded-lg">
                <option value="All">All Conditions</option>
                <option value="New">New</option>
                <option value="Good">Good</option>
                <option value="Fair">Fair</option>
              </select>

              <select value={priceFilter} onChange={(e) => setPriceFilter(e.target.value)} className="p-2 border rounded-lg">
                <option value="all">All Prices</option>
                <option value="under500">Under ₹500</option>
                <option value="500-1000">₹500 - ₹1000</option>
                <option value="1000plus">Above ₹1000</option>
              </select>

              <button onClick={openAddItem} className="px-4 py-2 bg-indigo-600 text-white rounded-lg">Post an Item</button>
            </div>
          </div>
        </motion.div>

        {/* Items grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => (
            <motion.div key={item.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-36 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-white text-lg font-semibold">
                {item.image ? <img src={item.image} alt={item.title} className="w-full h-full object-cover" /> : item.category}
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">{item.title}</h3>
                  <div className="text-sm text-gray-500">{new Date(item.createdAt).toLocaleDateString()}</div>
                </div>

                <p className="mt-2 text-gray-700 text-sm">{item.desc}</p>

                <div className="flex items-center justify-between mt-4">
                  <div>
                    <div className="text-sm text-gray-500">Seller</div>
                    <div className="text-sm font-medium">{item.sellerName}</div>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-semibold text-gray-900">₹{item.price}</div>
                    <div className={`text-xs mt-1 ${item.forSale ? 'text-emerald-600' : 'text-rose-600'}`}>{item.forSale ? 'For Sale' : 'Sold/Unavailable'}</div>
                  </div>
                </div>

                <div className="mt-4 flex gap-2">
                  <button onClick={() => openMessageModal(item.sellerId, item.sellerName)} className="flex-1 px-3 py-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">Message Seller</button>

                  {item.forSale && item.sellerId !== (user?.id ?? 999) && (
                    <button onClick={() => buyItem(item.id)} className="px-3 py-2 bg-emerald-600 text-white rounded-lg">Buy</button>
                  )}

                  {item.sellerId === (user?.id ?? 999) && (
                    <>
                      <button onClick={() => toggleListing(item.id)} className="px-3 py-2 bg-slate-50 border border-gray-200 rounded-lg">{item.forSale ? 'Unlist' : 'List'}</button>
                      <button onClick={() => removeItem(item.id)} className="px-3 py-2 bg-rose-50 text-rose-600 rounded-lg">Remove</button>
                    </>
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {filteredItems.length === 0 && (
            <div className="col-span-full text-center text-gray-500 py-8">
              No items match your filters or search.
            </div>
          )}
        </div>
      </div>

      {/* Add Item Modal */}
      {showAddItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={closeAddItem}></div>
          <motion.form initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} onSubmit={submitAddItem} className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10">
            <h3 className="text-lg font-semibold mb-2">Post an Item for Sale</h3>
            <div className="grid grid-cols-1 gap-2 mb-3">
              <input name="title" placeholder="Item title" value={itemForm.title} onChange={handleItemFormChange} className="p-2 border rounded-md" />
              <textarea name="desc" placeholder="Short description" value={itemForm.desc} onChange={handleItemFormChange} rows="3" className="p-2 border rounded-md" />
              <input name="price" placeholder="Price (₹)" value={itemForm.price} onChange={handleItemFormChange} type="number" min={0} className="p-2 border rounded-md" />
              <input name="category" placeholder="Category (Books / Electronics / Furniture / Misc)" value={itemForm.category} onChange={handleItemFormChange} className="p-2 border rounded-md" />
              <select name="condition" value={itemForm.condition} onChange={handleItemFormChange} className="p-2 border rounded-md">
                <option value="Good">Good</option>
                <option value="New">New</option>
                <option value="Fair">Fair</option>
              </select>
              <input name="image" placeholder="Image URL (optional)" value={itemForm.image} onChange={handleItemFormChange} className="p-2 border rounded-md" />
            </div>

            <div className="flex justify-end gap-2">
              <button type="button" onClick={closeAddItem} className="px-3 py-2 border rounded-md">Cancel</button>
              <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Post Item</button>
            </div>
          </motion.form>
        </div>
      )}

      {/* Message Modal */}
      {messageModal.open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={closeMessageModal}></div>
          <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="relative bg-white w-full max-w-md rounded-xl shadow-lg p-6 z-10">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold">Message {messageModal.sellerName}</h3>
                <p className="text-sm text-gray-500">Buyer will send a short message. Seller contacts back here.</p>
              </div>
              <button onClick={closeMessageModal} className="text-gray-400">✕</button>
            </div>

            <div className="mt-4 space-y-2">
              <div className="text-sm text-gray-600">Conversation</div>
              <div className="max-h-40 overflow-y-auto border border-gray-100 rounded-md p-2">
                {(messages[messageModal.sellerId] || []).map((m, idx) => (
                  <div key={idx} className="mb-2">
                    <div className="text-xs text-gray-400">{m.from} · {m.time}</div>
                    <div className="text-sm text-gray-700">{m.text}</div>
                  </div>
                ))}
                {(messages[messageModal.sellerId] || []).length === 0 && <div className="text-sm text-gray-400">No messages yet</div>}
              </div>

              <textarea value={messageModal.text} onChange={(e) => setMessageModal(prev => ({ ...prev, text: e.target.value }))} rows="3" placeholder="Write a short message to the seller..." className="w-full p-2 border rounded-md" />

              <div className="flex justify-end gap-2">
                <button onClick={closeMessageModal} className="px-3 py-2 border rounded-md">Close</button>
                <button onClick={sendMessage} className="px-4 py-2 bg-indigo-600 text-white rounded-md">Send</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default Marketplace;