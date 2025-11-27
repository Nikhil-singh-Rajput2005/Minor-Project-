import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const containerVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { staggerChildren: 0.12, when: 'beforeChildren' },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 6 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
  hover: { scale: 1.03, boxShadow: '0 8px 30px rgba(15, 23, 42, 0.12)' },
};

const statIconBg = (colors) => `bg-gradient-to-br ${colors} text-white p-3 rounded-lg shadow-md`;

// Simple SVG icons (keeps file self-contained)
const CalendarIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 7V3M16 7V3M3 11h18M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z" />
  </svg>
);

const PostIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10h10M7 6h10M8 16h.01M12 16h.01M16 16h.01" />
  </svg>
);

const PeopleIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17 21v-2a4 4 0 00-3-3.87M7 21v-2a4 4 0 013-3.87M12 11a4 4 0 100-8 4 4 0 000 8z" />
  </svg>
);

const BellIcon = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a2 2 0 10-4 0v1.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.437L2 17h5m8 0a3 3 0 11-6 0h6z" />
  </svg>
);

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const controls = useAnimation();

  useEffect(() => {
    // Small entrance animation when the page mounts
    controls.start('visible');
  }, [controls]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleCreatePost = () => navigate('/create-post');

  // dynamic stats (mock data; you can wire to API)
  const stats = [
    { title: 'Total Events', value: 12, icon: <CalendarIcon />, color: 'from-blue-500 to-blue-600' },
    { title: 'My Posts', value: 8, icon: <PostIcon />, color: 'from-purple-500 to-purple-600' },
    { title: 'Connections', value: 45, icon: <PeopleIcon />, color: 'from-green-500 to-green-600' },
    { title: 'Notifications', value: 3, icon: <BellIcon />, color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="bg-white rounded-2xl shadow-2xl p-8 mb-8 overflow-hidden"
          initial="hidden"
          animate={controls}
          variants={containerVariants}
        >
          <div className="flex items-center justify-between gap-6">
            <div className="flex-1 min-w-0">
              <motion.h1
                className="text-4xl md:text-4xl font-extrabold text-gray-900 mb-1"
                variants={cardVariants}
              >
                Welcome back, {user?.name ?? 'Student'}!
              </motion.h1>
              <motion.p className="text-gray-600 text-lg" variants={cardVariants}>
                Stay connected with your campus — discover events, share posts, and make new friends.
              </motion.p>

              <div className="mt-4 flex flex-wrap gap-3">
                <motion.button
                  onClick={handleCreatePost}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg shadow"
                >
                  <svg className="w-4 h-4 opacity-90" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" d="M12 4v16M4 12h16" />
                  </svg>
                  Create Post
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 border border-gray-200 bg-gray-50 px-4 py-2 rounded-lg"
                >
                  Explore Events
                </motion.button>
              </div>
            </div>

            <motion.div className="hidden md:flex items-center gap-4" variants={cardVariants}>
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-3xl font-semibold shadow-lg">
                {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">Member since</p>
                <p className="text-sm font-semibold text-gray-800">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</p>
                <motion.button
                  onClick={handleLogout}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-2 px-3 py-1 bg-red-50 text-red-600 rounded-md text-sm border border-red-100"
                >
                  Logout
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {stats.map((stat, idx) => (
            <motion.div
              key={idx}
              className="bg-white rounded-xl shadow-md p-6 cursor-default"
              variants={cardVariants}
              whileHover="hover"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={statIconBg(stat.color)}>{stat.icon}</div>
                  <div>
                    <p className="text-sm text-gray-500">{stat.title}</p>
                    <motion.div
                      className="text-2xl font-bold text-gray-900 mt-1"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.08 }}
                    >
                      {stat.value}
                    </motion.div>
                  </div>
                </div>

                <motion.div
                  className="text-xs text-gray-400"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 + idx * 0.06 }}
                >
                  {/* small sparkline placeholder */}
                  <svg viewBox="0 0 24 8" className="w-24 h-6 text-gray-200">
                    <path d="M0 6 C4 2, 8 7, 12 3 C16 0, 20 7, 24 4" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                  </svg>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main two-column content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <motion.div
            className="bg-white rounded-xl shadow-md p-6"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">Quick Actions</h2>
              <p className="text-sm text-gray-500">Take an action to get started</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <motion.button
                onClick={handleCreatePost}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 justify-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-3 rounded-lg shadow hover:from-indigo-700 hover:to-purple-700"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 4v16M4 12h16" />
                </svg>
                New Post
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 justify-center bg-white border border-gray-200 px-4 py-3 rounded-lg shadow-sm"
              >
                Browse Events
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 justify-center bg-white border border-gray-200 px-4 py-3 rounded-lg shadow-sm"
              >
                Find Roommates
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-3 justify-center bg-white border border-gray-200 px-4 py-3 rounded-lg shadow-sm"
              >
                Explore Groups
              </motion.button>
            </div>
          </motion.div>

          <motion.div
            className="bg-white rounded-xl shadow-md p-6"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-900">Profile</h2>
              <div className="text-right">
                <p className="text-sm text-gray-500">Save your personal info</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600 font-medium">Name</span>
                <span className="text-gray-900 font-semibold">{user?.name ?? '—'}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600 font-medium">Email</span>
                <span className="text-gray-900 font-semibold">{user?.email ?? '—'}</span>
              </div>

              <div className="flex justify-between items-center py-2 border-b">
                <span className="text-gray-600 font-medium">Role</span>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 capitalize">{user?.role ?? '—'}</span>
              </div>

              <div className="flex justify-between items-center py-2">
                <span className="text-gray-600 font-medium">Member Since</span>
                <span className="text-gray-900 font-semibold">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '—'}</span>
              </div>

              <div className="pt-3">
                <motion.button
                  onClick={() => navigate('/profile')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="py-2 px-4 bg-indigo-600 text-white rounded-md"
                >
                  Edit Profile
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Recent Activity */}
        <motion.div
          className="bg-white rounded-xl shadow-md p-6"
          initial="hidden"
          animate="visible"
          variants={cardVariants}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-semibold text-gray-900">Recent Activity</h2>
            <p className="text-sm text-gray-500">Latest posts & events in your campus</p>
          </div>

          <div className="space-y-4">
            <AnimatePresence>
              <motion.div
                className="flex items-center p-4 bg-blue-50 rounded-lg"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl mr-4">📅</div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Upcoming Tech Fest 2024</p>
                  <p className="text-sm text-gray-600">Event starts in 3 days • 156 interested</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">View</button>
              </motion.div>

              <motion.div
                className="flex items-center p-4 bg-purple-50 rounded-lg"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35, delay: 0.06 }}
              >
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl mr-4">💬</div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">New message from Study Group</p>
                  <p className="text-sm text-gray-600">2 hours ago • Group Chat</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all">Reply</button>
              </motion.div>

              <motion.div
                className="flex items-center p-4 bg-green-50 rounded-lg"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.35, delay: 0.12 }}
              >
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl mr-4">✨</div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">Your post got 24 new likes</p>
                  <p className="text-sm text-gray-600">5 hours ago • "Tips for Final Exams"</p>
                </div>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all">View</button>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Dashboard;