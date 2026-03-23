import { motion } from 'framer-motion';
import { cardVariants } from '../utils/animations';

export default function GroupCard({ group, index, isJoined, onJoinClick }) {
  return (
    <motion.div
      layout
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(80, 0, 200, 0.18)' }}
      className="bg-white/60 backdrop-blur-lg rounded-2xl shadow-2xl overflow-hidden border border-indigo-100 hover:border-indigo-300 transition-all"
    >
      <motion.div
        className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 flex items-center justify-center text-7xl"
        whileHover={{ scale: 1.08 }}
      >
        {group.icon}
      </motion.div>
      <div className="p-6">
        <motion.div
          className="flex items-start justify-between mb-2"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 + 0.1 }}
        >
          <h3 className="text-xl font-bold text-gray-900/90">{group.name}</h3>
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: index * 0.05 + 0.15, type: 'spring' }}
            className={`px-2 py-1 rounded-full text-xs font-semibold ${
              group.activity === 'Very Active' ? 'bg-green-100 text-green-800' :
              group.activity === 'Active' ? 'bg-blue-100 text-blue-800' :
              'bg-gray-100 text-gray-800'
            }`}
          >
            {group.activity}
          </motion.span>
        </motion.div>
        <motion.p
          className="text-sm text-gray-700/80 mb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.05 + 0.2 }}
        >
          {group.description}
        </motion.p>
        <motion.div
          className="flex items-center justify-between mb-4"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 + 0.25 }}
        >
          <motion.div
            className="flex items-center text-sm text-gray-600"
            whileHover={{ x: 5 }}
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            {group.members} members
          </motion.div>
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05 + 0.3, type: 'spring' }}
            className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full"
          >
            {group.category}
          </motion.span>
        </motion.div>
        <motion.button
          onClick={onJoinClick}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.05 + 0.35 }}
          className={`w-full py-2 rounded-lg font-medium shadow-md transition-all ${
            isJoined
              ? 'bg-green-600 text-white hover:bg-green-700 from-green-600 to-emerald-600'
              : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:from-indigo-700 hover:to-purple-700'
          }`}
        >
          {isJoined ? '✓ Joined' : 'Join Group'}
        </motion.button>
      </div>
    </motion.div>
  );
}
