import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// ... (other imports and constants remain unchanged)

const initialItems = [
  { id: 1, name: 'Used Textbook: Data Structures', price: 500, sellerId: 101, sellerName: 'Sarah Johnson', description: 'In good condition, used for one semester.', forSale: true },
  { id: 2, name: 'Laptop Stand', price: 150, sellerId: 102, sellerName: 'Mike Chen', description: 'Adjustable laptop stand, like new.', forSale: true },
  { id: 3, name: 'Dorm Room Essentials Kit', price: 300, sellerId: 103, sellerName: 'Emma Wilson', description: 'Includes bedding, towels, and kitchen supplies.', forSale: true },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const controls = useAnimation();

  // ... (other state variables remain unchanged)

  const [items, setItems] = useState(initialItems);
  const [showAddItem, setShowAddItem] = useState(false);
  const [itemForm, setItemForm] = useState({ name: '', price: 0, description: '', forSale: true });

  // ... (other functions remain unchanged)

  const openAddItem = () => {
    setItemForm({ name: '', price: 0, description: '', forSale: true });
    setShowAddItem(true);
  };

  const closeAddItem = () => {
    setShowAddItem(false);
    setItemForm({ name: '', price: 0, description: '', forSale: true });
  };

  const handleItemFormChange = (e) => {
    const { name, value } = e.target;
    setItemForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const submitAddItem = (e) => {
    e?.preventDefault?.();
    if (!itemForm.name.trim()) return alert('Item name is required');
    const newItem = {
      id: Date.now(),
      name: itemForm.name.trim(),
      price: itemForm.price || 0,
      description: itemForm.description.trim() || 'No description provided',
      sellerId: user?.id ?? 999,
      sellerName: user?.name ?? 'You',
      forSale: itemForm.forSale,
    };
    setItems(prev => [newItem, ...prev]);
    closeAddItem();
  };

  const buyItem = (itemId) => {
    const item = items.find(i => i.id === itemId);
    if (!item) return;
    if (item.sellerId === (user?.id ?? 999)) return alert('You cannot buy your own item');
    if (!item.forSale) return alert('This item is not for sale');
    if (!confirm(`Buy "${item.name}" for ₹${item.price}?`)) return;
    // simulate purchase
    alert('Purchase successful. You can now contact the seller.');
  };

  // ... (other functions remain unchanged)

  return (
    <div className="min-h-screen text-slate-900 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* ... (other sections remain unchanged) */}

        {/* Shopping Section */}
        <motion.div id="shopping-section" className="bg-white rounded-xl shadow-sm p-6 mb-10 border border-slate-100" initial="hidden" animate="visible" variants={cardVariants}>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-slate-900">Shopping Marketplace</h2>
            <button onClick={openAddItem} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Add Item</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {items.map((item) => (
              <div key={item.id} className="border rounded-lg p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
                <div>
                  <h3 className="font-semibold text-slate-900">{item.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{item.description}</p>
                  <div className="mt-2 text-sm font-semibold text-slate-900">₹{item.price}</div>
                </div>

                <div className="mt-3 flex items-center justify-between">
                  <div className="text-sm text-slate-600">By <span className="font-medium text-slate-900">{item.sellerName}</span></div>
                  <button onClick={() => buyItem(item.id)} className="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm">Buy</button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Add Item Modal */}
        <AnimatePresence>
          {showAddItem && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/40" onClick={closeAddItem}></div>
              <motion.form onSubmit={submitAddItem} initial={{ y: 40 }} animate={{ y: 0 }} exit={{ y: 40 }} className="relative bg-white w-full max-w-lg rounded-xl shadow-lg p-6 z-10">
                <h3 className="text-lg font-semibold mb-2">Add a New Item</h3>
                <div className="grid grid-cols-1 gap-2 mb-2">
                  <input name="name" placeholder="Item Name" value={itemForm.name} onChange={handleItemFormChange} className="p-2 border rounded-md" required />
                  <input name="price" placeholder="Price" value={itemForm.price} onChange={handleItemFormChange} type="number" min={0} className="p-2 border rounded-md" required />
                  <textarea name="description" rows="4" placeholder="Description" value={itemForm.description} onChange={handleItemFormChange} className="p-2 border rounded-md" />
                </div>

                <div className="flex justify-end gap-2">
                  <button type="button" onClick={closeAddItem} className="px-3 py-2 border rounded-md">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Add Item</button>
                </div>
              </motion.form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ... (other sections remain unchanged) */}
      </div>
    </div>
  );
};

export default Dashboard;