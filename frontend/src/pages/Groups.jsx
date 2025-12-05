import { useState } from 'react';
import { motion } from 'framer-motion';

const Groups = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = ['all', 'tech', 'sports', 'arts', 'academic', 'social', 'volunteering'];

  const groups = [
    {
      id: 1,
      name: 'Coding Club',
      category: 'tech',
      members: 234,
      icon: '💻',
      description: 'Learn programming, participate in hackathons, and build amazing projects together.',
      activity: 'Very Active'
    },
    {
      id: 2,
      name: 'Basketball Team',
      category: 'sports',
      members: 45,
      icon: '🏀',
      description: 'Join our basketball team for regular practices, tournaments, and friendly matches.',
      activity: 'Active'
    },
    {
      id: 3,
      name: 'Drama Society',
      category: 'arts',
      members: 89,
      icon: '🎭',
      description: 'Explore theater, acting, and stage performance. Annual plays and workshops.',
      activity: 'Very Active'
    },
    {
      id: 4,
      name: 'Study Group - CS',
      category: 'academic',
      members: 67,
      icon: '📚',
      description: 'Collaborative learning for Computer Science students. Weekly study sessions.',
      activity: 'Moderate'
    },
    {
      id: 5,
      name: 'Photography Club',
      category: 'arts',
      members: 123,
      icon: '📷',
      description: 'Capture moments, learn photography techniques, and share your artistic vision.',
      activity: 'Active'
    },
    {
      id: 6,
      name: 'Debate Club',
      category: 'academic',
      members: 56,
      icon: '🗣️',
      description: 'Enhance your public speaking and critical thinking through structured debates.',
      activity: 'Very Active'
    },
    {
      id: 7,
      name: 'Hiking & Adventure',
      category: 'social',
      members: 178,
      icon: '⛰️',
      description: 'Explore nature trails, go on adventures, and connect with outdoor enthusiasts.',
      activity: 'Active'
    },
    {
      id: 8,
      name: 'Community Service',
      category: 'volunteering',
      members: 145,
      icon: '🤝',
      description: 'Make a difference through volunteering and community outreach programs.',
      activity: 'Very Active'
    },
    {
      id: 9,
      name: 'Music Band',
      category: 'arts',
      members: 34,
      icon: '🎸',
      description: 'Form bands, practice together, and perform at campus events.',
      activity: 'Moderate'
    },
    {
      id: 10,
      name: 'Robotics Club',
      category: 'tech',
      members: 78,
      icon: '🤖',
      description: 'Design, build, and program robots. Participate in robotics competitions.',
      activity: 'Very Active'
    },
    {
      id: 11,
      name: 'Book Club',
      category: 'social',
      members: 92,
      icon: '📖',
      description: 'Read and discuss books monthly. Share your love for literature.',
      activity: 'Active'
    },
    {
      id: 12,
      name: 'Environmental Club',
      category: 'volunteering',
      members: 156,
      icon: '🌱',
      description: 'Promote sustainability and environmental awareness on campus.',
      activity: 'Active'
    }
  ];

  const filteredGroups = selectedCategory === 'all'
    ? groups
    : groups.filter(group => group.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Student Groups</h1>
          <p className="text-gray-600 text-lg">Discover and join communities that match your interests</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-wrap gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Create Group Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:from-indigo-700 hover:to-purple-700"
          >
            + Create New Group
          </motion.button>
        </motion.div>

        {/* Groups Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGroups.map((group, index) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-7xl">
                {group.icon}
              </div>

              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{group.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                    group.activity === 'Very Active' ? 'bg-green-100 text-green-800' :
                    group.activity === 'Active' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {group.activity}
                  </span>
                </div>

                <p className="text-sm text-gray-600 mb-4">{group.description}</p>

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center text-sm text-gray-600">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {group.members} members
                  </div>
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full">
                    {group.category}
                  </span>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Join Group
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No groups found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Groups;