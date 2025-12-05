// Add this at the top with your other imports
const initialItemsForSale = [
  { id: 1, name: 'Used Textbook: Data Structures', price: 500, seller: 'Sarah Johnson', description: 'In good condition, used for one semester.' },
  { id: 2, name: 'Laptop Stand', price: 300, seller: 'Mike Chen', description: 'Adjustable laptop stand, like new.' },
  { id: 3, name: 'Dorm Room Essentials Kit', price: 1500, seller: 'Emma Wilson', description: 'Includes bedding, towels, and kitchenware.' },
];

// Add this to your state
const [itemsForSale, setItemsForSale] = useState(initialItemsForSale);

// Replace the goShop function
const goShop = () => navigate('/shop');

// Replace the section in the return statement
<motion.div className="bg-white rounded-xl shadow-sm p-6 mb-10 border border-slate-100" initial="hidden" animate="visible" variants={cardVariants}>
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-2xl font-semibold text-slate-900">Shopping Marketplace</h2>
    <button onClick={() => {/* Logic to add new item for sale */}} className="px-3 py-2 bg-indigo-600 text-white rounded-md">Add Item</button>
  </div>

  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
    {itemsForSale.map((item) => (
      <div key={item.id} className="border rounded-lg p-4 flex flex-col justify-between shadow-sm hover:shadow-md transition-all">
        <div>
          <h3 className="font-semibold text-slate-900">{item.name}</h3>
          <p className="text-sm text-slate-600 mt-1">{item.description}</p>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm font-semibold text-slate-900">₹{item.price}</div>
          <button onClick={() => {/* Logic to buy item */}} className="px-3 py-1 bg-emerald-600 text-white rounded-md text-sm">Buy</button>
        </div>
        <div className="text-xs text-slate-500 mt-2">Seller: {item.seller}</div>
      </div>
    ))}
  </div>
</motion.div>