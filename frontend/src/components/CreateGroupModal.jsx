import React from 'react';

export default function CreateGroupModal({ show, onClose, onSubmit, newGroup, onChange, categories }) {
  if (!show) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
      <form onSubmit={onSubmit} className="bg-white/90 backdrop-blur-xl rounded-2xl shadow-2xl p-8 w-full max-w-md relative border border-indigo-100">
        <h2 className="text-2xl font-bold mb-4 text-indigo-700">Create New Group</h2>
        <label className="block mb-2 font-medium">Group Name</label>
        <input
          type="text"
          name="name"
          value={newGroup.name}
          onChange={onChange}
          className="w-full mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        />
        <label className="block mb-2 font-medium">Category</label>
        <select
          name="category"
          value={newGroup.category}
          onChange={onChange}
          className="w-full mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          required
        >
          {categories.filter(c => c !== 'all').map((cat) => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
        <label className="block mb-2 font-medium">Icon (emoji)</label>
        <input
          type="text"
          name="icon"
          value={newGroup.icon}
          onChange={onChange}
          className="w-full mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="e.g. 🎨"
          maxLength={2}
        />
        <label className="block mb-2 font-medium">Description</label>
        <textarea
          name="description"
          value={newGroup.description}
          onChange={onChange}
          className="w-full mb-4 px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          rows={3}
          required
        />
        <div className="flex justify-end gap-3">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300">Cancel</button>
          <button type="submit" className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700">Add Group</button>
        </div>
      </form>
    </div>
  );
}
