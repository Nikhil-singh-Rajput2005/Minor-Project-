import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { containerVariants, itemVariants, cardVariants, pageContainerVariants, buttonVariants } from '../utils/animations';
import { groupsApi } from '../utils/apiCalls';
import GroupCard from '../components/GroupCard';
import CreateGroupModal from '../components/CreateGroupModal';

const categories = ['all', 'tech', 'sports', 'arts', 'academic', 'social', 'volunteering'];

const Groups = () => {
  const { isDark } = useTheme();
  const { user } = useAuth();
  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-white text-gray-900',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border-gray-200',
    text: isDark ? 'text-white' : 'text-gray-900',
    secondaryText: isDark ? 'text-gray-300' : 'text-gray-600',
    input: isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300',
  }), [isDark]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [joinedGroups, setJoinedGroups] = useState([]);
  const [newGroup, setNewGroup] = useState({
    name: '',
    category: 'tech',
    icon: '',
    description: '',
  });
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch groups from API
  useEffect(() => {
    const fetchGroups = async () => {
      try {
        setLoading(true);
        const response = await groupsApi.getAllGroups();
        setGroups(response.data || []);
      } catch (err) {
        console.error('Failed to fetch groups:', err);
        // Fallback to mock data
        setGroups([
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
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchGroups();
  }, []);

  const filteredGroups = selectedCategory === 'all'
    ? groups
    : groups.filter(group => group.category === selectedCategory);

  const handleCreateGroup = () => {
    setShowModal(true);
    setNewGroup({ name: '', category: 'tech', icon: '', description: '' });
  };

  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setNewGroup((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddGroup = (e) => {
    e.preventDefault();
    if (!newGroup.name.trim() || !newGroup.category.trim()) return;
    setGroups((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        name: newGroup.name,
        category: newGroup.category,
        members: 1,
        icon: newGroup.icon || '👥',
        description: newGroup.description,
        activity: 'New',
      },
    ]);
    setShowModal(false);
  };

  const handleJoinGroup = async (groupId) => {
    if (!user) {
      alert('Please log in to join a group');
      return;
    }

    try {
      if (joinedGroups.includes(groupId)) {
        await groupsApi.leaveGroup(groupId);
        setJoinedGroups((prev) => prev.filter(id => id !== groupId));
        setGroups((prev) =>
          prev.map((group) =>
            group.id === groupId
              ? { ...group, members: Math.max(0, group.members - 1) }
              : group
          )
        );
      } else {
        await groupsApi.joinGroup(groupId);
        setJoinedGroups((prev) => [...prev, groupId]);
        setGroups((prev) =>
          prev.map((group) =>
            group.id === groupId
              ? { ...group, members: group.members + 1 }
              : group
          )
        );
      }
    } catch (err) {
      console.error('Failed to update group membership:', err);
      // Fall back to local state update if API fails
      setJoinedGroups((prev) =>
        prev.includes(groupId)
          ? prev.filter(id => id !== groupId)
          : [...prev, groupId]
      );
    }
  };

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <motion.div 
        className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-8"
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
            className={`text-4xl font-bold ${themeClasses.text} mb-2`}
          >
            Student Groups
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className={`${themeClasses.secondaryText} text-lg`}
          >
            Discover and join communities that match your interests
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          variants={containerVariants}
          className="mb-8 flex flex-wrap gap-3 justify-center"
        >
          {categories.map((category, idx) => (
            <motion.button
              key={category}
              variants={itemVariants}
              custom={idx}
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all shadow-md ${
                selectedCategory === category
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                  : isDark
                  ? 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                  : 'bg-white/80 text-gray-700 hover:bg-indigo-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Create Group Button */}
        <motion.div
          variants={itemVariants}
          className="mb-8"
        >
          <motion.button
            variants={buttonVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold shadow-lg hover:from-indigo-700 hover:to-purple-700"
            onClick={handleCreateGroup}
          >
            + Create New Group
          </motion.button>
        </motion.div>

        {/* Modal for creating a new group */}
        <CreateGroupModal
          show={showModal}
          onClose={() => setShowModal(false)}
          onSubmit={handleAddGroup}
          newGroup={newGroup}
          onChange={handleModalChange}
          categories={categories}
        />

        {/* Groups Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
        >
          <AnimatePresence>
            {filteredGroups.map((group, index) => (
              <GroupCard
                key={group.id}
                group={group}
                index={index}
                isJoined={joinedGroups.includes(group.id)}
                onJoinClick={() => handleJoinGroup(group.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredGroups.length === 0 && (
          <motion.div 
            className="text-center py-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <p className={`${themeClasses.secondaryText} text-lg`}>No groups found in this category</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Groups;