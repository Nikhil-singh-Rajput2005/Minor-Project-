// Comprehensive Framer Motion Animation Variants
// Used throughout the application for consistent, smooth animations

// ============================================================================
// PAGE-LEVEL ANIMATIONS
// ============================================================================

export const pageContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
      duration: 0.5,
    },
  },
};

export const pageVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

// ============================================================================
// FADE ANIMATIONS
// ============================================================================

export const fadeInVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ============================================================================
// CARD ANIMATIONS
// ============================================================================

export const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
  hover: {
    y: -8,
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// ITEM ANIMATIONS (for lists)
// ============================================================================

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.05,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
};

export const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.1,
    },
  },
};

// ============================================================================
// CONTAINER ANIMATIONS
// ============================================================================

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

// ============================================================================
// HEADER ANIMATIONS
// ============================================================================

export const headerVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: 'easeOut',
      staggerChildren: 0.1,
    },
  },
};

// ============================================================================
// FORM INPUT ANIMATIONS
// ============================================================================

export const inputVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: (custom = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: custom * 0.05,
      duration: 0.3,
      ease: 'easeOut',
    },
  }),
};

// ============================================================================
// BUTTON ANIMATIONS
// ============================================================================

export const buttonVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: (custom = 0) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: custom * 0.05,
      duration: 0.3,
      type: 'spring',
      stiffness: 400,
      damping: 25,
    },
  }),
  hover: {
    scale: 1.05,
    transition: { duration: 0.2 },
  },
  tap: {
    scale: 0.95,
    transition: { duration: 0.1 },
  },
};

// ============================================================================
// TAB ANIMATIONS
// ============================================================================

export const tabVariants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    x: -20,
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// BADGE ANIMATIONS
// ============================================================================

export const badgeVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.3, type: 'spring', stiffness: 500 },
  },
};

// ============================================================================
// MODAL ANIMATIONS
// ============================================================================

export const modalVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.9 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut', type: 'spring' },
  },
  exit: {
    opacity: 0,
    y: 50,
    scale: 0.9,
    transition: { duration: 0.3 },
  },
};

export const backdropVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.2 },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

// ============================================================================
// SKELETON LOADING ANIMATIONS
// ============================================================================

export const skeletonVariants = {
  loading: {
    opacity: [0.6, 1, 0.6],
    transition: {
      duration: 1.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ============================================================================
// SCALE ANIMATIONS
// ============================================================================

export const scaleUpVariants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ============================================================================
// SLIDE ANIMATIONS
// ============================================================================

export const slideInLeftVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

export const slideInRightVariants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ============================================================================
// BOUNCE ANIMATIONS
// ============================================================================

export const bounceVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      type: 'spring',
      stiffness: 300,
      damping: 15,
    },
  },
};

// ============================================================================
// GLOW ANIMATIONS
// ============================================================================

export const glowVariants = {
  glow: {
    boxShadow: [
      '0 0 10px rgba(79, 70, 229, 0.3)',
      '0 0 20px rgba(79, 70, 229, 0.6)',
      '0 0 10px rgba(79, 70, 229, 0.3)',
    ],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ============================================================================
// ROTATION ANIMATIONS
// ============================================================================

export const rotateVariants = {
  hidden: { opacity: 0, rotate: -90 },
  visible: {
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.4, ease: 'easeOut' },
  },
};

// ============================================================================
// PULSE ANIMATIONS
// ============================================================================

export const pulseVariants = {
  pulse: {
    scale: [1, 1.05, 1],
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ============================================================================
// FLOAT ANIMATIONS (subtle vertical movement)
// ============================================================================

export const floatVariants = {
  float: {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
};

// ============================================================================
// DEFAULT EXPORT (if needed)
// ============================================================================

export default {
  pageContainerVariants,
  pageVariants,
  fadeInVariants,
  cardVariants,
  itemVariants,
  listVariants,
  containerVariants,
  staggerContainerVariants,
  headerVariants,
  inputVariants,
  buttonVariants,
  tabVariants,
  badgeVariants,
  modalVariants,
  backdropVariants,
  skeletonVariants,
  scaleUpVariants,
  slideInLeftVariants,
  slideInRightVariants,
  bounceVariants,
  glowVariants,
  rotateVariants,
  pulseVariants,
  floatVariants,
};
