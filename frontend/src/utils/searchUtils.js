// Global search utilities
export const searchEvents = (events, query) => {
  if (!query.trim()) return events;

  const q = query.toLowerCase();
  return events.filter(event =>
    event.title.toLowerCase().includes(q) ||
    event.description?.toLowerCase().includes(q) ||
    event.location?.toLowerCase().includes(q) ||
    event.category?.toLowerCase().includes(q)
  );
};

export const searchPosts = (posts, query) => {
  if (!query.trim()) return posts;

  const q = query.toLowerCase();
  return posts.filter(post =>
    post.content?.toLowerCase().includes(q) ||
    post.title?.toLowerCase().includes(q) ||
    post.tags?.some(tag => tag.toLowerCase().includes(q))
  );
};

export const searchNotes = (notes, query) => {
  if (!query.trim()) return notes;

  const q = query.toLowerCase();
  return notes.filter(note =>
    note.title?.toLowerCase().includes(q) ||
    note.subject?.toLowerCase().includes(q) ||
    note.content?.toLowerCase().includes(q)
  );
};

export const searchMarketplace = (items, query) => {
  if (!query.trim()) return items;

  const q = query.toLowerCase();
  return items.filter(item =>
    item.name?.toLowerCase().includes(q) ||
    item.description?.toLowerCase().includes(q) ||
    item.category?.toLowerCase().includes(q)
  );
};

export const globalSearch = (allData, query) => {
  if (!query.trim()) return { events: [], posts: [], notes: [], marketplace: [] };

  return {
    events: searchEvents(allData.events || [], query),
    posts: searchPosts(allData.posts || [], query),
    notes: searchNotes(allData.notes || [], query),
    marketplace: searchMarketplace(allData.marketplace || [], query),
  };
};

// Filter utilities
export const filterByCategory = (items, category) => {
  if (!category || category === 'all') return items;
  return items.filter(item => item.category === category);
};

export const filterByDateRange = (items, startDate, endDate) => {
  return items.filter(item => {
    if (!item.date && !item.createdAt) return true;
    const itemDate = new Date(item.date || item.createdAt);
    return itemDate >= startDate && itemDate <= endDate;
  });
};

export const filterByPriceRange = (items, minPrice, maxPrice) => {
  return items.filter(item => {
    const price = item.price || 0;
    return price >= minPrice && price <= maxPrice;
  });
};

export const sortBy = (items, sortType) => {
  const sorted = [...items];
  switch (sortType) {
    case 'newest':
      return sorted.sort((a, b) => new Date(b.createdAt || b.date) - new Date(a.createdAt || a.date));
    case 'oldest':
      return sorted.sort((a, b) => new Date(a.createdAt || a.date) - new Date(b.createdAt || b.date));
    case 'price-low':
      return sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
    case 'price-high':
      return sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
    case 'popular':
      return sorted.sort((a, b) => (b.likes || b.attendees?.length || 0) - (a.likes || a.attendees?.length || 0));
    default:
      return sorted;
  }
};
