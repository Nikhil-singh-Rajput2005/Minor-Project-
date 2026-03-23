import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { containerVariants, itemVariants, cardVariants, pageContainerVariants, inputVariants, buttonVariants } from '../utils/animations';
import { postsApi } from '../utils/apiCalls';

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
  const { isDark } = useTheme();
  const [newPost, setNewPost] = useState('');
  const [posts, setPosts] = useState([]);
  const [likedPosts, setLikedPosts] = useState([]);
  const [commentingPostId, setCommentingPostId] = useState(null);
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch posts from API
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const response = await postsApi.getAllPosts();
        setPosts(response.data || initialPosts);
      } catch (err) {
        console.error('Failed to fetch posts:', err);
        // Fallback to initial posts if API fails
        setPosts(initialPosts);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
    heading: isDark ? 'text-white' : 'text-gray-900',
    subheading: isDark ? 'text-gray-300' : 'text-gray-600',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg',
    input: isDark ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'border-gray-300 text-gray-900',
    button: isDark ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-indigo-600 text-white hover:bg-indigo-700',
    postText: isDark ? 'text-white' : 'text-gray-900',
    postMeta: isDark ? 'text-gray-400' : 'text-gray-600',
  }), [isDark]);

  const handlePostSubmit = async (e) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    try {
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

      // Send to API
      await postsApi.createPost(newPostObj);

      // prepend the new post so it appears at the top
      setPosts((prev) => [newPostObj, ...prev]);
      setNewPost('');
    } catch (err) {
      console.error('Failed to create post:', err);
      // Fallback to local state update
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
      setPosts((prev) => [newPostObj, ...prev]);
      setNewPost('');
    }
  };

  const handleLikePost = async (postId) => {
    if (!user) {
      alert('Please log in to like posts');
      return;
    }

    try {
      if (likedPosts.includes(postId)) {
        await postsApi.likePost(postId);
        setLikedPosts((prev) => prev.filter(id => id !== postId));
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likes: Math.max(0, post.likes - 1) } : post
          )
        );
      } else {
        await postsApi.likePost(postId);
        setLikedPosts((prev) => [...prev, postId]);
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
          )
        );
      }
    } catch (err) {
      console.error('Failed to like post:', err);
      // Fallback to local state update
      if (likedPosts.includes(postId)) {
        setLikedPosts((prev) => prev.filter(id => id !== postId));
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likes: Math.max(0, post.likes - 1) } : post
          )
        );
      } else {
        setLikedPosts((prev) => [...prev, postId]);
        setPosts((prev) =>
          prev.map((post) =>
            post.id === postId ? { ...post, likes: post.likes + 1 } : post
          )
        );
      }
    }
  };

  const handleCommentClick = (postId) => {
    if (!user) {
      alert('Please log in to comment');
      return;
    }
    setCommentingPostId(postId);
  };

  const handleAddComment = async (postId) => {
    if (!commentText.trim()) return;

    try {
      await postsApi.commentOnPost(postId, { content: commentText });
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, comments: post.comments + 1 } : post
        )
      );
      setCommentText('');
      setCommentingPostId(null);
    } catch (err) {
      console.error('Failed to add comment:', err);
      // Fallback to local state update
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, comments: post.comments + 1 } : post
        )
      );
      setCommentText('');
      setCommentingPostId(null);
    }
  };

  const handleSharePost = async (postId) => {
    if (!user) {
      alert('Please log in to share posts');
      return;
    }

    try {
      // API call would go here to track share
      setPosts((prev) =>
        prev.map((post) =>
          post.id === postId ? { ...post, shares: post.shares + 1 } : post
        )
      );
      alert('Post shared successfully!');
    } catch (err) {
      console.error('Failed to share post:', err);
    }
  };

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <motion.div 
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={pageContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <motion.h1
            variants={itemVariants}
            className={`text-4xl font-bold mb-2 ${themeClasses.heading}`}
          >
            Campus Feed
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className={`text-lg ${themeClasses.subheading}`}
          >
            Share your thoughts and stay updated with your community
          </motion.p>
        </motion.div>

        {/* Create Post Card */}
        <motion.div
          variants={cardVariants}
          className={`rounded-xl p-6 mb-6 ${themeClasses.card}`}
        >
          <div className="flex items-start space-x-4">
            <motion.div 
              className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-semibold flex-shrink-0"
              whileHover={{ scale: 1.1 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </motion.div>
            <form onSubmit={handlePostSubmit} className="flex-1">
              <motion.textarea
                variants={inputVariants}
                custom={0}
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="What's on your mind?"
                className={`w-full p-4 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none border ${themeClasses.input}`}
                rows="3"
                whileFocus={{ scale: 1.02 }}
              />
              <div className="mt-4 flex items-center justify-between">
                <motion.div 
                  className="flex space-x-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                >
                  <motion.button 
                    type="button" 
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📷
                  </motion.button>
                  <motion.button 
                    type="button" 
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    📎
                  </motion.button>
                  <motion.button 
                    type="button" 
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    😊
                  </motion.button>
                </motion.div>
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
                variants={cardVariants}
                initial="hidden"
                animate="visible"
                exit={{ opacity: 0, y: -10 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                whileHover={{ boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)' }}
                className={`rounded-xl p-6 ${themeClasses.card}`}
              >
                {/* Post Header */}
                <motion.div 
                  className="flex items-center space-x-4 mb-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 + 0.1 }}
                >
                  <motion.div 
                    className="w-12 h-12 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl font-semibold"
                    whileHover={{ scale: 1.1 }}
                  >
                    {post.avatar}
                  </motion.div>
                  <div className="flex-1">
                    <motion.h3 
                      className={`font-semibold ${themeClasses.postText}`}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.15 }}
                    >
                      {post.author}
                    </motion.h3>
                    <motion.p 
                      className="text-sm text-gray-500"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.05 + 0.2 }}
                    >
                      {post.time}
                    </motion.p>
                  </div>
                  <motion.button 
                    className="text-gray-400 hover:text-gray-600"
                    whileHover={{ rotate: 90, scale: 1.1 }}
                    transition={{ duration: 0.2 }}
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
                    </svg>
                  </motion.button>
                </motion.div>

                {/* Post Content */}
                <motion.p 
                  className="text-gray-700 mb-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 + 0.25 }}
                >
                  {post.content}
                </motion.p>

                {/* Post Actions */}
                <motion.div
                  className="flex items-center justify-between pt-4 border-t border-gray-100"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 + 0.3 }}
                >
                  <motion.button
                    onClick={() => handleLikePost(post.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center space-x-2 ${
                      likedPosts.includes(post.id) ? 'text-red-600' : 'text-gray-600 hover:text-indigo-600'
                    }`}
                  >
                    <svg className="w-5 h-5" fill={likedPosts.includes(post.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                    <span>{post.likes}</span>
                  </motion.button>

                  <motion.button
                    onClick={() => handleCommentClick(post.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                    <span>{post.comments}</span>
                  </motion.button>

                  <motion.button
                    onClick={() => handleSharePost(post.id)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center space-x-2 text-gray-600 hover:text-indigo-600"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    <span>{post.shares}</span>
                  </motion.button>
                </motion.div>

                {/* Comment Section */}
                {commentingPostId === post.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-gray-100"
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder="Write a comment..."
                        className={`flex-1 px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            handleAddComment(post.id);
                          }
                        }}
                      />
                      <motion.button
                        onClick={() => handleAddComment(post.id)}
                        disabled={!commentText.trim()}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Post
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Posts;