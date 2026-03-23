import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { fuzzySearch, rankContent } from '../utils/recommendationEngine';

const Search = () => {
  const { isDark } = useTheme();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const queryParam = searchParams.get('q') || '';

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('relevance');

  // Mock data from different sections (will be replaced with API calls)
  const mockPosts = [
    { id: 1, type: 'post', title: 'Python tips for beginners', author: 'John Doe', category: 'posts', content: 'Just finished learning Python basics...' },
    { id: 2, type: 'post', title: 'Web development best practices', author: 'Jane Smith', category: 'posts', content: 'Here are some web dev tips...' },
  ];

  const mockEvents = [
    { id: 1, type: 'event', title: 'Tech Fest 2024', description: 'Annual technology festival', category: 'events', location: 'Main Hall', date: 'Dec 15' },
    { id: 2, type: 'event', title: 'Coding Hackathon', description: '24-hour coding marathon', category: 'events', location: 'Lab', date: 'Dec 22' },
  ];

  const mockNotes = [
    { id: 1, type: 'note', title: 'Data Structures Notes', author: 'Mike Chen', category: 'notes', price: 150 },
    { id: 2, type: 'note', title: 'Algorithm Basics', author: 'Sarah', category: 'notes', price: 100 },
  ];

  const mockItems = [
    { id: 1, type: 'item', title: 'Study Table', seller: 'John', category: 'marketplace', price: 1200 },
    { id: 2, type: 'item', title: 'Laptop Charger', seller: 'Emma', category: 'marketplace', price: 650 },
  ];

  const mockGroups = [
    { id: 1, type: 'group', title: 'Coding Club', description: 'For all coding enthusiasts', category: 'groups', members: 145 },
    { id: 2, type: 'group', title: 'Study Group', description: 'Group for semester prep', category: 'groups', members: 89 },
  ];

  const allResults = [...mockPosts, ...mockEvents, ...mockNotes, ...mockItems, ...mockGroups];

  // Filter and search results with fuzzy matching and smart ranking
  const filteredResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    // Use fuzzy search with typo tolerance
    const searchFieldMap = {
      post: ['title', 'content', 'author'],
      event: ['title', 'description', 'location'],
      note: ['title', 'author'],
      item: ['title', 'seller'],
      group: ['title', 'description'],
    };

    const categoryResults = allResults.filter(result =>
      selectedCategory === 'all' || result.category === selectedCategory
    );

    // Apply fuzzy search
    const fuzzyMatches = categoryResults.filter(result => {
      const searchFields = searchFieldMap[result.type] || ['title'];
      const fuzzyFiltered = fuzzySearch([result], searchQuery, searchFields, 2);
      return fuzzyFiltered.length > 0;
    });

    // Rank results by relevance
    const rankedResults = rankContent(fuzzyMatches, {
      engagement: 0.5,
      recency: 0.3,
      quality: 0.2,
    });

    return rankedResults;
  }, [searchQuery, selectedCategory]);

  // Sort results
  const sortedResults = useMemo(() => {
    const sorted = [...filteredResults];
    if (sortBy === 'newest') sorted.sort((a, b) => b.id - a.id);
    return sorted;
  }, [filteredResults, sortBy]);

  const categories = [
    { label: 'All Results', value: 'all' },
    { label: 'Posts', value: 'posts', count: mockPosts.length },
    { label: 'Events', value: 'events', count: mockEvents.length },
    { label: 'Notes', value: 'notes', count: mockNotes.length },
    { label: 'Marketplace', value: 'marketplace', count: mockItems.length },
    { label: 'Groups', value: 'groups', count: mockGroups.length },
  ];

  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-md',
    text: isDark ? 'text-white' : 'text-gray-900',
    secondaryText: isDark ? 'text-gray-300' : 'text-gray-600',
    input: isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'border-gray-300',
  }), [isDark]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const getResultBadge = (type) => {
    const badges = {
      post: '📝',
      event: '🎪',
      note: '📚',
      item: '🛍️',
      group: '👥',
    };
    return badges[type] || '📌';
  };

  const getCategoryColor = (category) => {
    const colors = {
      posts: 'bg-blue-100 text-blue-800',
      events: 'bg-purple-100 text-purple-800',
      notes: 'bg-green-100 text-green-800',
      marketplace: 'bg-yellow-100 text-yellow-800',
      groups: 'bg-pink-100 text-pink-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <motion.div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Search Bar */}
        <motion.form onSubmit={handleSearch} className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search across all content... posts, events, notes, items, groups"
              className={`w-full px-6 py-3 text-lg rounded-lg border-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
            />
            <button
              type="submit"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-indigo-600 text-white px-4 py-1 rounded-lg hover:bg-indigo-700"
            >
              Search
            </button>
          </motion.div>
        </motion.form>

        {/* Results Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <p className={`text-lg font-semibold ${themeClasses.text}`}>
            {searchQuery && `Found ${sortedResults.length} result${sortedResults.length !== 1 ? 's' : ''} for "${searchQuery}"`}
          </p>
        </motion.div>

        {searchQuery && (
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Filters Sidebar */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className={`${themeClasses.card} rounded-xl p-6 space-y-4`}>
                <h3 className={`text-lg font-semibold ${themeClasses.text}`}>Filter</h3>

                {/* Category Filter */}
                <div>
                  <p className={`text-sm font-medium ${themeClasses.secondaryText} mb-3`}>Category</p>
                  <div className="space-y-2">
                    {categories.map((cat) => (
                      <motion.button
                        key={cat.value}
                        onClick={() => setSelectedCategory(cat.value)}
                        whileHover={{ scale: 1.05 }}
                        className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                          selectedCategory === cat.value
                            ? 'bg-indigo-600 text-white'
                            : `text-gray-700 hover:${isDark ? 'bg-gray-700' : 'bg-gray-100'}`
                        }`}
                      >
                        <span>{cat.label}</span>
                        {cat.count && <span className="float-right">{cat.count}</span>}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Sort Options */}
                <div>
                  <p className={`text-sm font-medium ${themeClasses.secondaryText} mb-3`}>Sort By</p>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className={`w-full p-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  >
                    <option value="relevance">Relevance</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="lg:col-span-3"
            >
              <AnimatePresence>
                {sortedResults.length > 0 ? (
                  <div className="space-y-4">
                    {sortedResults.map((result, idx) => (
                      <motion.div
                        key={result.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        whileHover={{ scale: 1.02 }}
                        className={`${themeClasses.card} rounded-lg p-6 cursor-pointer hover:shadow-lg transition-shadow`}
                      >
                        <div className="flex items-start gap-4">
                          <span className="text-3xl">{getResultBadge(result.type)}</span>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h3 className={`text-xl font-semibold ${themeClasses.text}`}>{result.title}</h3>
                              <span className={`px-2 py-1 text-xs rounded-full font-medium ${getCategoryColor(result.category)}`}>
                                {result.category.charAt(0).toUpperCase() + result.category.slice(1)}
                              </span>
                            </div>
                            <p className={`text-sm ${themeClasses.secondaryText} mb-3`}>
                              {result.content || result.description}
                            </p>
                            <div className={`text-xs ${themeClasses.secondaryText} flex flex-wrap gap-4`}>
                              {result.author && <span>👤 {result.author}</span>}
                              {result.seller && <span>🏪 {result.seller}</span>}
                              {result.price && <span>💰 ₹{result.price}</span>}
                              {result.location && <span>📍 {result.location}</span>}
                              {result.date && <span>📅 {result.date}</span>}
                              {result.members && <span>👥 {result.members} members</span>}
                            </div>
                          </div>
                          <button className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-sm hover:bg-indigo-700">
                            View
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : searchQuery ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-center py-12 ${themeClasses.secondaryText}`}
                  >
                    <p className="text-lg">No results found for "{searchQuery}"</p>
                    <p className="text-sm mt-2">Try adjusting your search terms or filters</p>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-center py-12 ${themeClasses.secondaryText}`}
                  >
                    <p className="text-lg">Start searching to find posts, events, notes, marketplace items, and groups</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}

        {!searchQuery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className={`text-center py-16 ${themeClasses.secondaryText}`}
          >
            <p className="text-xl mb-4">🔍 Start searching to discover content from your community</p>
            <div className="mt-8 grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
              {['Posts', 'Events', 'Notes', 'Marketplace', 'Groups', 'Faculty'].map((category) => (
                <button
                  key={category}
                  onClick={() => setSearchQuery(category)}
                  className={`px-4 py-3 rounded-lg font-medium transition-all hover:scale-105 ${
                    isDark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-white hover:bg-gray-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Search;