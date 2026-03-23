import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ 
  message, 
  type = 'info', 
  onClose, 
  duration = 4000,
  show = true 
}) => {
  React.useEffect(() => {
    if (!show || !duration) return;

    const timer = setTimeout(onClose, duration);
    return () => clearTimeout(timer);
  }, [show, duration, onClose]);

  const typeStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const iconTypes = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          className={`fixed bottom-4 right-4 p-4 border rounded-lg ${typeStyles[type]} shadow-lg max-w-sm`}
        >
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">{iconTypes[type]}</span>
            <span className="flex-1">{message}</span>
            <button
              onClick={onClose}
              className="text-lg font-bold hover:opacity-70"
            >
              ✕
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
