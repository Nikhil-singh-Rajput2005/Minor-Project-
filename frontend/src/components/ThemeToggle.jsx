import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="relative w-14 h-8 rounded-full bg-gradient-to-r from-orange-400 to-pink-400 dark:from-indigo-600 dark:to-purple-600 p-1 flex items-center cursor-pointer transition-all duration-300"
      aria-label="Toggle theme"
    >
      <motion.div
        animate={{ x: isDark ? 24 : 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="w-6 h-6 rounded-full bg-white shadow-lg flex items-center justify-center"
      >
        {isDark ? (
          <span className="text-lg">🌙</span>
        ) : (
          <span className="text-lg">☀️</span>
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
