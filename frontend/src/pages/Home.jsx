import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Home = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const { isDark } = useTheme();

  if (isAuthenticated) {
    navigate('/dashboard');
    return null;
  }

  const features = [
    {
      icon: '🎓',
      title: 'Campus Events',
      description: 'Discover and join exciting events happening on your campus. Network with peers and build connections.',
      color: 'from-blue-500 to-indigo-600'
    },
    {
      icon: '💬',
      title: 'Social Feed',
      description: 'Stay connected with your peers through posts and updates. Share ideas, get feedback, and grow together.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: '🏠',
      title: 'Find Roommates',
      description: 'Connect with compatible roommates for your college life. Find your perfect living companion easily.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: '👥',
      title: 'Join Groups',
      description: 'Find and join communities that match your interests. Learn, collaborate, and make friends.',
      color: 'from-amber-500 to-orange-600'
    },
    {
      icon: '📚',
      title: 'Buy & Sell Notes',
      description: 'Access study materials from peers or sell your own notes. Build your study arsenal affordably.',
      color: 'from-rose-500 to-red-600'
    },
    {
      icon: '🛍️',
      title: 'Marketplace',
      description: 'Buy and sell items within the campus community. Find great deals on books, electronics, furniture, and more.',
      color: 'from-cyan-500 to-blue-600'
    }
  ];

  const stats = [
    { value: '10K+', label: 'Active Students' },
    { value: '500+', label: 'Monthly Events' },
    { value: '50+', label: 'Student Groups' },
    { value: '1000+', label: 'Notes Listed' }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900' : 'bg-gradient-to-b from-slate-50 via-white to-slate-50'} transition-colors duration-300`}>
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 sm:py-32">
        <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-br from-indigo-900/20 via-transparent to-purple-900/20' : 'bg-gradient-to-br from-indigo-100/50 via-transparent to-purple-100/50'}`}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${isDark ? 'bg-indigo-900/30 text-indigo-300' : 'bg-indigo-100 text-indigo-700'} mb-6 text-sm font-semibold backdrop-blur-sm`}>
              ✨ Welcome to Campus Connect
            </div>

            <h1 className={`text-5xl md:text-6xl lg:text-7xl font-extrabold ${isDark ? 'text-white' : 'text-slate-900'} mb-6 leading-tight`}>
              Your Community, <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">Your People</span>
            </h1>
            
            <p className={`text-xl md:text-2xl ${isDark ? 'text-gray-300' : 'text-slate-600'} mb-8 max-w-3xl mx-auto leading-relaxed`}>
              Connect with students, discover events, buy and sell items, and build lasting relationships within your college community.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className={`px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg text-lg font-semibold shadow-lg hover:shadow-xl transition-all`}
              >
                Get Started Free
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/login')}
                className={`px-8 py-4 ${isDark ? 'bg-gray-800 text-indigo-400 border-2 border-indigo-500' : 'bg-white text-indigo-600 border-2 border-indigo-600'} rounded-lg text-lg font-semibold hover:opacity-90 transition-all`}
              >
                Sign In
              </motion.button>
            </div>

            {/* Stats */}
            <div className={`grid grid-cols-2 md:grid-cols-4 gap-6 mt-16 pt-16 ${isDark ? 'border-gray-700' : 'border-slate-200'} border-t`}>
              {stats.map((stat, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * idx, duration: 0.5 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-indigo-500">{stat.value}</div>
                  <div className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>Everything You Need</h2>
            <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-slate-600'} max-w-2xl mx-auto`}>
              Powerful features designed to enhance your college experience and help you thrive.
            </p>
          </motion.div>
          
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {features.map((feature, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8, transitiion: { duration: 0.3 } }}
                className={`group relative p-6 rounded-xl ${isDark ? 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700' : 'bg-gradient-to-br from-slate-50 to-white border border-slate-200'} shadow-sm hover:shadow-lg transition-all`}
              >
                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${feature.color} text-white flex items-center justify-center text-3xl mb-4 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-3`}>{feature.title}</h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-slate-600'} leading-relaxed`}>{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className={`py-20 ${isDark ? 'bg-gradient-to-br from-gray-900 via-transparent to-gray-900' : 'bg-gradient-to-br from-slate-50 via-transparent to-slate-50'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-16"
          >
            <h2 className={`text-4xl md:text-5xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-4`}>How It Works</h2>
            <p className={`text-xl ${isDark ? 'text-gray-300' : 'text-slate-600'} max-w-2xl mx-auto`}>
              Get started in seconds and join thousands of active students today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: 1, title: 'Sign Up', description: 'Create your free account with your college email.' },
              { step: 2, title: 'Connect', description: 'Find friends, join groups, and explore events.' },
              { step: 3, title: 'Engage', description: 'Post, chat, buy/sell, and build your network.' },
            ].map((item) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * item.step, duration: 0.5 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 text-white flex items-center justify-center text-2xl font-bold mb-4 mx-auto">
                  {item.step}
                </div>
                <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-900'} mb-2`}>{item.title}</h3>
                <p className={`${isDark ? 'text-gray-300' : 'text-slate-600'}`}>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 ${isDark ? 'bg-gray-900' : 'bg-white'} transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-2xl overflow-hidden p-8 md:p-16 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white text-center"
          >
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Ready to Connect?</h2>
              <p className="text-lg mb-8 text-indigo-100 max-w-xl mx-auto">
                Join thousands of students already using Campus Connect to enhance their college experience.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate('/signup')}
                className="px-8 py-4 bg-white text-indigo-600 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all"
              >
                Create Your Account
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;