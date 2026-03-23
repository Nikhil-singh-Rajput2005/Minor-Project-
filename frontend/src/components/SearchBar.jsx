import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { globalSearch } from '../utils/searchUtils';

const SearchBar = ({ allData = {} }) => {
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [results, setResults] = useState({ events: [], posts: [], notes: [], marketplace: [] });
  const navigate = useNavigate();

  const handleSearch = (q) => {
    setQuery(q);
    if (q.trim()) {
      const searchResults = globalSearch(allData, q);
      setResults(searchResults);
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  const handleResultClick = (type, item) => {
    const routes = {
      events: `/events?id=${item.id}`,
      posts: `/posts?id=${item.id}`,
      notes: `/dashboard?tab=notes&id=${item.id}`,
      marketplace: `/dashboard?tab=marketplace&id=${item.id}`,
    };
    navigate(routes[type]);
    setQuery('');
    setIsOpen(false);
  };

  const totalResults = Object.values(results).reduce((sum, arr) => sum + arr.length, 0);

  return (
    <div className="relative w-full max-w-md">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => handleSearch(e.target.value)}
          onFocus={() => query && setIsOpen(true)}
          placeholder="Search events, posts, notes..."
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
          🔍
        </span>
      </div>

      <AnimatePresence>
        {isOpen && query && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 z-50 max-h-96 overflow-y-auto"
          >
            {totalResults === 0 ? (
              <div className="p-4 text-center text-gray-500 dark:text-gray-400">
                No results found for "{query}"
              </div>
            ) : (
              <>
                {results.events.length > 0 && (
                  <div className="border-b dark:border-gray-700">
                    <div className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                      Events ({results.events.length})
                    </div>
                    {results.events.map(event => (
                      <button
                        key={event.id}
                        onClick={() => handleResultClick('events', event)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="font-medium text-gray-900 dark:text-white">{event.title}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{event.date}</div>
                      </button>
                    ))}
                  </div>
                )}

                {results.posts.length > 0 && (
                  <div className="border-b dark:border-gray-700">
                    <div className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                      Posts ({results.posts.length})
                    </div>
                    {results.posts.map(post => (
                      <button
                        key={post.id}
                        onClick={() => handleResultClick('posts', post)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="font-medium text-gray-900 dark:text-white truncate">{post.title || post.content?.substring(0, 50)}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">by {post.authorName}</div>
                      </button>
                    ))}
                  </div>
                )}

                {results.notes.length > 0 && (
                  <div className="border-b dark:border-gray-700">
                    <div className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                      Notes ({results.notes.length})
                    </div>
                    {results.notes.map(note => (
                      <button
                        key={note.id}
                        onClick={() => handleResultClick('notes', note)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="font-medium text-gray-900 dark:text-white">{note.title}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">{note.subject}</div>
                      </button>
                    ))}
                  </div>
                )}

                {results.marketplace.length > 0 && (
                  <div>
                    <div className="px-4 py-2 text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                      Marketplace ({results.marketplace.length})
                    </div>
                    {results.marketplace.map(item => (
                      <button
                        key={item.id}
                        onClick={() => handleResultClick('marketplace', item)}
                        className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                      >
                        <div className="font-medium text-gray-900 dark:text-white">{item.name}</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">₹{item.price}</div>
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SearchBar;
