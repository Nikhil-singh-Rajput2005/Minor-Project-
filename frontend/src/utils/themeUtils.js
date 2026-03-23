/**
 * Theme utility functions to centralize dark/light mode styling
 * Reduces code duplication across components
 */

/**
 * Get background and text color classes based on theme
 */
export const getBgClasses = (isDark) =>
  isDark ? 'bg-gray-950 text-white' : 'text-slate-900 bg-white';

/**
 * Get card styling classes based on theme
 */
export const getCardClasses = (isDark) =>
  isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-slate-100';

/**
 * Get hero card styling for dashboard
 */
export const getHeroCardClasses = (isDark) =>
  isDark ? 'bg-gradient-to-r from-gray-900 to-gray-800 border-gray-700 ring-gray-700' : 'bg-gradient-to-r from-white to-slate-50 border-slate-100 ring-slate-100';

/**
 * Get text color classes
 */
export const getTextClasses = (isDark, intensity = 'base') => {
  const darkText = {
    base: 'text-white',
    secondary: 'text-gray-300',
    muted: 'text-gray-400',
  };
  const lightText = {
    base: 'text-slate-900',
    secondary: 'text-slate-600',
    muted: 'text-slate-500',
  };
  return isDark ? darkText[intensity] : lightText[intensity];
};

/**
 * Get button styling classes
 */
export const getButtonClasses = (isDark, variant = 'secondary') => {
  if (variant === 'primary') return 'bg-indigo-600 text-white hover:bg-indigo-700';
  if (variant === 'danger') return isDark ? 'bg-red-700 text-white hover:bg-red-800' : 'bg-red-100 text-red-700 hover:bg-red-200';
  return isDark ? 'bg-gray-800 border border-gray-700 text-white hover:bg-gray-700' : 'border border-slate-200 bg-white text-slate-900 hover:bg-slate-50';
};

/**
 * Get overlay gradient classes
 */
export const getOverlayClasses = (isDark) =>
  isDark ? 'bg-gradient-to-b from-gray-950/70 via-transparent/20 to-gray-950/80' : 'bg-gradient-to-b from-white/70 via-transparent/20 to-white/80';

/**
 * Get badge/pill styling
 */
export const getBadgeClasses = (isDark) =>
  isDark ? 'bg-gray-800/70' : 'bg-white/70';

/**
 * Get input/form field styling
 */
export const getInputClasses = (isDark) =>
  isDark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-900';

/**
 * Get border classes
 */
export const getBorderClasses = (isDark) =>
  isDark ? 'border-gray-700' : 'border-slate-200';

/**
 * Get gradient background values (for inline styles)
 */
export const getGradientBackgrounds = (isDark) => ({
  overlay: isDark
    ? 'linear-gradient(180deg, rgba(15,23,42,0.85), rgba(15,23,42,0.6))'
    : 'linear-gradient(180deg, rgba(255,255,255,0.85), rgba(248,250,255,0.6))',
  slide: isDark
    ? 'linear-gradient(90deg, rgba(17,24,39,0.92), rgba(17,24,39,0.92))'
    : 'linear-gradient(90deg, rgba(255,255,255,0.92), rgba(255,255,255,0.92))',
});

/**
 * Get navigation button styling
 */
export const getNavButtonClasses = (isDark) =>
  isDark ? 'bg-gray-800 border-gray-700 text-white' : 'border-slate-200 bg-white text-slate-900';

/**
 * Get small action button styling
 */
export const getSmallButtonClasses = (isDark, color = 'indigo') => {
  const colorMap = {
    indigo: isDark ? 'bg-indigo-600 text-white' : 'bg-indigo-600 text-white',
    emerald: isDark ? 'bg-emerald-600 text-white' : 'bg-emerald-600 text-white',
  };
  return `px-3 py-1 rounded-md text-sm ${colorMap[color] || colorMap.indigo}`;
};

/**
 * Get hover state classes
 */
export const getHoverClasses = (isDark) =>
  isDark ? 'hover:bg-gray-700' : 'hover:bg-slate-50';
