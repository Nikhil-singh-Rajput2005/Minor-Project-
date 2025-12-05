import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const initialPosts = [
  {
    id: 1,
    author: 'Sarah Johnson',
    avatar: 'S',
    time: '2 hours ago',
    content: 'Just finished my final project presentation! 🎉 Thanks to everyone who helped me prepare. The journey was challenging but incredibly rewarding.',
    likes: 45,
    comments: 12,
    shares: 3
  },
  {
    id: 2,
    author: 'Mike Chen',
    avatar: 'M',
    time: '4 hours ago',
    content: 'Looking for study partners for the upcoming Data Structures exam. Anyone interested in forming a study group? 📚',
    likes: 28,
    comments: 8,
    shares: 5
  },
  {
    id: 3,
    author: 'Emma Wilson',
    avatar: 'E',
    time: '6 hours ago',
    content: 'The sunset from the library rooftop is absolutely beautiful today! 🌅 Perfect spot to take a study break.',
    likes: 67,
    comments: 15,
    shares: 8
  },
  {
    id: 4,
    author: 'Alex Martinez',
    avatar: 'A',
    time: '1 day ago',
    content: 'Reminder: Tech Club meeting tomorrow at 5 PM in Room 301. We\'ll be discussing our upcoming hackathon project. See you there! 💻',
    likes: 34,
    comments: 6,
    shares: 12
  }
];

const Posts = () => {
  const { user } = useAuth();
  const [newPost, setNewPost] = useState('');
  // make posts stateful so new posts are shown until refresh
  const [posts, setPosts] = useState(initialPosts);

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    const created = new Date();
    const newPostObj = {
      id: Date.now(),
      author: user?.name ?? 'You',
      avatar: (user?.name?.charAt(0) ?? 'U').toUpperCase(),
      time: 'Just now',
      content: newPost.trim(),
      likes: 0,
      comments: 0,
      shares: 0,
      createdAt: created.toISOString(),
    };

    // prepend the new post so it appears at the top
    setPosts((prev) => [newPostObj, ...prev]);
    setNewPost('');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Campus Feed</h1>
          <p className="text-gray-600 text-lg">Share your thoughts and stay updated with your community</p>
        </motion.div>

        {/* Create Post Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6 mb-6"
        >
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-semibold flex-shrink-0">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <form onSubmit={handlePostSubmit} className="flex-1">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's on your mind?"
                className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                rows="3"
              />
              <div className="mt-4 flex items-center justify-between">
                <div className="flex space-x-2">
                  <button type="button" className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    📷
                  </button>
                  <button type="button" className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    📎
                  </button>
                  <button type="button" className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                    😊
                  </button>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  type="submit"
                  disabled={!newPost.trim()}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Post
                </motion.button>
              </div>
            </form>
          </div>
        </motion.div>

        {/* Posts List */}
        <div className="space-y-6">
          <AnimatePresence>
            {posts.map((post, index) => (
              <motion.div
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: index * 0.05 }}
                className="bg-white rounded-xl shadow-lg p-6"
              >
                {/* Post Header */}
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-semibold">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{post.author}</h3>
                    <p className="text-sm text-gray-500">{post.time}</p>
                  </div>
                  <button className="text-gray-400 hover:text-gray-600">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </button>
                </div>

                {/* Post Content */}
                <p className="text-gray-700 mb-4">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{post.likes}</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>{post.comments}</span>
                  </motion.button>

                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    <span>{post.shares}</span>
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Posts;