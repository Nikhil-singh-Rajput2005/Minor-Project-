import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

// ... (other imports and constants remain unchanged)

const initialItems = [
  { id: 1, name: 'Used Textbook: Data Structures', price: 500, seller: 'Sarah Johnson', description: 'In good condition, used for one semester.', forSale: true },
  { id: 2, name: 'Laptop Stand', price: 300, seller: 'Mike Chen', description: 'Adjustable laptop stand, like new.', forSale: true },
  { id: 3, name: 'Graphing Calculator', price: 1500, seller: 'Emma Wilson', description: 'Barely used, includes original box.', forSale: true },
];

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const controls = useAnimation();

  // ... (other state variables remain unchanged)
  
  const [items, setItems] = useState(initialItems);
  const [showAddItem, setShowAddItem] = useState(false);
  const [itemForm, setItemForm] = useState({ name: '', price: 0, description: '' });

  // ... (other functions remain unchanged)

  const openAddItem = () => {
    setItemForm({ name: '', price: 0, description: '' });
    setShowAddItem(true);
  };

  const closeAddItem = () => {
    setShowAddItem(false);
    setItemForm({ name: '', price: 0, description: '' });
  };

  const handleItemFormChange = (e) => {
    const { name, value } = e.target;
    setItemForm(prev => ({ ...prev, [name]: name === 'price' ? Number(value) : value }));
  };

  const submitAddItem = (e) => {
    e.preventDefault();
    if (!itemForm.name.trim()) return alert('Item name is required');
    const newItem = {
      id: Date.now(),
      name: itemForm.name.trim(),
      price: itemForm.price || 0,
      seller: user?.name ?? 'You',
      description: itemForm.description.trim() || 'No description provided',
      forSale: true,
    };
    setItems(prev => [newItem, ...prev]);
    closeAddItem();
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
                  <div className="text-sm text-slate-600">By <span className="font-medium text-slate-900">{item.seller}</span></div>
                  <button onClick={() => alert(`Purchased ${item.name} for ₹${item.price}`)} className="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm">Buy</button>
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
                <h3 className="text-lg font-semibold mb-2">Add an Item</h3>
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