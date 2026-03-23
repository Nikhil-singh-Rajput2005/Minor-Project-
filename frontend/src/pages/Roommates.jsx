import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { containerVariants, itemVariants, cardVariants, pageContainerVariants } from '../utils/animations';
import { calculateMatchScore, getMatchBreakdown, getMatchedProfiles, getRecommendationReason } from '../utils/matchingAlgorithm';

const Roommates = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();

  // Mock roommate profiles (will be replaced with API calls)
  const [roommateProfiles] = useState([
    {
      id: 1,
      name: 'Sarah Johnson',
      avatar: 'S',
      year: '2nd Year',
      major: 'Computer Science',
      budget: '₹15,000-20,000',
      livingStyle: { cleanliness: 9, quietHours: 'Yes', socializing: 8 },
      interests: ['coding', 'gaming', 'music'],
      bio: 'Looking for a clean, quiet roommate who loves tech discussions.',
      location: 'Campus Area',
      gender: 'Female',
      image: '👩‍🎓'
    },
    {
      id: 2,
      name: 'Mike Chen',
      avatar: 'M',
      year: '3rd Year',
      major: 'Engineering',
      budget: '₹12,000-18,000',
      livingStyle: { cleanliness: 7, quietHours: 'No', socializing: 9 },
      interests: ['sports', 'movies', 'cooking'],
      bio: 'Friendly and outgoing! Love hosting hangouts. No pets.',
      location: 'Near Campus',
      gender: 'Male',
      image: '👨‍🎓'
    },
    {
      id: 3,
      name: 'Emma Wilson',
      avatar: 'E',
      year: '2nd Year',
      major: 'Business',
      budget: '₹18,000-25,000',
      livingStyle: { cleanliness: 10, quietHours: 'No', socializing: 7 },
      interests: ['reading', 'yoga', 'travel'],
      bio: 'Organized and responsible. Looking for mature, independent roommate.',
      location: 'Downtown',
      gender: 'Female',
      image: '👩‍💼'
    },
    {
      id: 4,
      name: 'Ravi Kumar',
      avatar: 'R',
      year: '1st Year',
      major: 'Physics',
      budget: '₹10,000-15,000',
      livingStyle: { cleanliness: 8, quietHours: 'Yes', socializing: 6 },
      interests: ['science', 'puzzles', 'cricket'],
      bio: 'Focused on studies. Need disciplined roommate.',
      location: 'Campus Area',
      gender: 'Male',
      image: '📚'
    },
    {
      id: 5,
      name: 'Priya Sharma',
      avatar: 'P',
      year: '2nd Year',
      major: 'Psychology',
      budget: '₹14,000-19,000',
      livingStyle: { cleanliness: 8, quietHours: 'Yes', socializing: 8 },
      interests: ['art', 'hiking', 'photography'],
      bio: 'Creative and open-minded. Would love to connect!',
      location: 'Nearby Area',
      gender: 'Female',
      image: '🎨'
    },
    {
      id: 6,
      name: 'Alex Martinez',
      avatar: 'A',
      year: '3rd Year',
      major: 'Architecture',
      budget: '₹16,000-22,000',
      livingStyle: { cleanliness: 7, quietHours: 'No', socializing: 9 },
      interests: ['design', 'travel', 'music'],
      bio: 'Designer looking for creative roommate to share ideas with.',
      location: 'Downtown',
      gender: 'Non-Binary',
      image: '🏗️'
    }
  ]);

  // User preferences for filtering
  const [userPreferences, setUserPreferences] = useState({
    budget: 'all',
    cleanliness: 'all',
    socializing: 'all',
    quietHours: 'all',
    gender: 'all',
    interests: [],
    livingStyle: {
      cleanliness: 5,
      quietHours: 'No',
      socializing: 5
    }
  });

  const [favorites, setFavorites] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  // Calculate match percentage between user and roommate
  const calculateMatch = (profile) => {
    return calculateMatchScore(userPreferences, profile);
  };

  // Filter profiles based on preferences and search
  const filteredProfiles = roommateProfiles.filter(profile => {
    if (searchQuery && !profile.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;

    if (userPreferences.budget !== 'all') {
      const [minBudget, maxBudget] = userPreferences.budget.split('-').map(b => parseInt(b.replace('₹', '')));
      const profileBudget = profile.budget.match(/\d+/g);
      if (!profileBudget) return false;
      const profileMin = parseInt(profileBudget[0]) * 1000;
      if (profileMin > maxBudget * 1000) return false;
    }

    if (userPreferences.gender !== 'all' && userPreferences.gender !== profile.gender) return false;

    return true;
  });

  // Sort by match percentage
  const sortedProfiles = [...filteredProfiles].sort((a, b) => calculateMatch(b) - calculateMatch(a));

  const toggleFavorite = (id) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(fav => fav !== id) : [...prev, id]);
  };

  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white shadow-lg',
    text: isDark ? 'text-white' : 'text-gray-900',
    secondaryText: isDark ? 'text-gray-300' : 'text-gray-600',
    input: isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300',
  }), [isDark]);

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <motion.div
        className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={pageContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className={`text-4xl font-bold ${themeClasses.text} mb-2`}>
            Find Your Perfect Roommate
          </h1>
          <p className={`${themeClasses.secondaryText} text-lg`}>
            Connect with compatible students and find your ideal living companion
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          variants={cardVariants}
          className={`${themeClasses.card} rounded-xl shadow-lg p-6 mb-8`}
        >
          <div className="space-y-4">
            {/* Search Bar */}
            <motion.input
              variants={itemVariants}
              type="text"
              placeholder="Search by name or interests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
            />

            {/* Filters */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.div variants={itemVariants}>
                <label className={`block text-sm font-medium mb-2 ${themeClasses.text}`}>Budget Range</label>
                <select
                  value={userPreferences.budget}
                  onChange={(e) => setUserPreferences({...userPreferences, budget: e.target.value})}
                  className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                >
                  <option value="all">Any Budget</option>
                  <option value="0-10000">₹0 - ₹10,000</option>
                  <option value="10000-15000">₹10,000 - ₹15,000</option>
                  <option value="15000-20000">₹15,000 - ₹20,000</option>
                  <option value="20000-50000">₹20,000+</option>
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className={`block text-sm font-medium mb-2 ${themeClasses.text}`}>Cleanliness</label>
                <select
                  value={userPreferences.cleanliness}
                  onChange={(e) => setUserPreferences({...userPreferences, cleanliness: e.target.value})}
                  className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                >
                  <option value="all">Any Style</option>
                  <option value="7">Very Clean (7+)</option>
                  <option value="5">Moderately Clean (5+)</option>
                  <option value="3">Relaxed (3+)</option>
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className={`block text-sm font-medium mb-2 ${themeClasses.text}`}>Socializing</label>
                <select
                  value={userPreferences.socializing}
                  onChange={(e) => setUserPreferences({...userPreferences, socializing: e.target.value})}
                  className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                >
                  <option value="all">Any Level</option>
                  <option value="8">Very Social (8+)</option>
                  <option value="5">Moderate (5+)</option>
                  <option value="3">Quiet (3+)</option>
                </select>
              </motion.div>

              <motion.div variants={itemVariants}>
                <label className={`block text-sm font-medium mb-2 ${themeClasses.text}`}>Gender</label>
                <select
                  value={userPreferences.gender}
                  onChange={(e) => setUserPreferences({...userPreferences, gender: e.target.value})}
                  className={`w-full px-3 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                >
                  <option value="all">Any Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Non-Binary">Non-Binary</option>
                </select>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Roommate Cards Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
        >
          <AnimatePresence>
            {sortedProfiles.length > 0 ? (
              sortedProfiles.map((profile, idx) => {
                const matchScore = calculateMatch(profile);
                const isFavorite = favorites.includes(profile.id);

                return (
                  <motion.div
                    key={profile.id}
                    variants={cardVariants}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ delay: idx * 0.05 }}
                    whileHover={{ y: -8 }}
                    className={`${themeClasses.card} rounded-xl overflow-hidden`}
                  >
                    {/* Profile Header */}
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6 text-white flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="text-5xl">{profile.image}</div>
                        <div>
                          <h3 className="text-xl font-bold">{profile.name}</h3>
                          <p className="text-indigo-100">{profile.major}</p>
                        </div>
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => toggleFavorite(profile.id)}
                        className="text-2xl"
                      >
                        {isFavorite ? '❤️' : '🤍'}
                      </motion.button>
                    </div>

                    <div className="p-6">
                      {/* Match Score */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="mb-4 p-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-lg"
                      >
                        <div className="text-sm font-medium">Compatibility Match</div>
                        <div className="text-2xl font-bold">{matchScore}%</div>
                        <div className="w-full bg-green-900 rounded-full h-2 mt-2">
                          <div className="bg-white h-2 rounded-full" style={{ width: `${matchScore}%` }}></div>
                        </div>
                        <p className="text-xs text-green-100 mt-2">{getRecommendationReason(matchScore)}</p>
                      </motion.div>

                      {/* Match Breakdown */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={`mb-4 p-3 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}
                      >
                        <p className="text-xs font-semibold mb-2">Match Breakdown:</p>
                        <div className="space-y-1 text-xs">
                          {(() => {
                            const breakdown = getMatchBreakdown(userPreferences, profile);
                            return (
                              <>
                                <div className="flex justify-between">
                                  <span>Budget Compatibility:</span>
                                  <span className="font-medium">{Math.round(breakdown.budget)}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Living Style:</span>
                                  <span className="font-medium">{Math.round(breakdown.livingStyle)}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Interests Match:</span>
                                  <span className="font-medium">{Math.round(breakdown.interests)}%</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Quiet Hours:</span>
                                  <span className="font-medium">{Math.round(breakdown.quietHours)}%</span>
                                </div>
                              </>
                            );
                          })()}
                        </div>
                      </motion.div>

                      {/* Bio */}
                      <p className={`${themeClasses.secondaryText} text-sm mb-4`}>{profile.bio}</p>

                      {/* Details */}
                      <div className="space-y-2 mb-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold min-w-24">Year:</span>
                          <span>{profile.year}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold min-w-24">Budget:</span>
                          <span>{profile.budget}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold min-w-24">Location:</span>
                          <span>{profile.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-semibold min-w-24">Quiet Hours:</span>
                          <span>{profile.livingStyle.quietHours}</span>
                        </div>
                      </div>

                      {/* Living Style Scores */}
                      <div className="space-y-2 mb-4 text-xs">
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="font-medium">Cleanliness</span>
                            <span>{profile.livingStyle.cleanliness}/10</span>
                          </div>
                          <div className={`h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                            <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${profile.livingStyle.cleanliness * 10}%` }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between mb-1">
                            <span className="font-medium">Social</span>
                            <span>{profile.livingStyle.socializing}/10</span>
                          </div>
                          <div className={`h-2 rounded-full ${isDark ? 'bg-gray-700' : 'bg-gray-200'}`}>
                            <div className="bg-purple-500 h-2 rounded-full" style={{ width: `${profile.livingStyle.socializing * 10}%` }}></div>
                          </div>
                        </div>
                      </div>

                      {/* Interests */}
                      <div className="mb-4">
                        <p className="text-xs font-semibold mb-2">Interests:</p>
                        <div className="flex flex-wrap gap-2">
                          {profile.interests.map((interest) => (
                            <span key={interest} className="px-3 py-1 bg-indigo-600 text-white text-xs rounded-full">
                              {interest}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
                        >
                          Message
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg font-medium hover:bg-indigo-50"
                        >
                          View Profile
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`col-span-full text-center py-12 ${themeClasses.secondaryText}`}
              >
                <p className="text-lg">No roommates found matching your preferences.</p>
                <p className="text-sm mt-2">Try adjusting your filters!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <motion.div variants={itemVariants} className="mt-12">
            <h2 className={`text-2xl font-bold ${themeClasses.text} mb-4`}>❤️ Your Favorites ({favorites.length})</h2>
            <motion.div className={`${themeClasses.card} rounded-xl p-6`}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {roommateProfiles
                  .filter(p => favorites.includes(p.id))
                  .map((profile) => (
                    <motion.div
                      key={profile.id}
                      className={`${isDark ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4 flex items-center gap-4`}
                    >
                      <div className="text-4xl">{profile.image}</div>
                      <div>
                        <p className="font-semibold">{profile.name}</p>
                        <p className={`text-sm ${themeClasses.secondaryText}`}>{profile.major}</p>
                        <button className="text-sm text-indigo-600 mt-2 hover:underline">Message</button>
                      </div>
                    </motion.div>
                  ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

export default Roommates;
