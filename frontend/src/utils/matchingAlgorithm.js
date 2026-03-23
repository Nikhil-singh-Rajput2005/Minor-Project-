/**
 * Advanced Roommate Matching Algorithm
 * Implements multiple scoring methods for compatibility matching
 */

/**
 * Calculate cosine similarity between two arrays of numbers
 * Returns a score between -1 and 1, where 1 is perfect match
 */
const cosineSimilarity = (vec1, vec2) => {
  if (vec1.length !== vec2.length) return 0;

  const dotProduct = vec1.reduce((sum, a, i) => sum + a * vec2[i], 0);
  const magnitude1 = Math.sqrt(vec1.reduce((sum, a) => sum + a * a, 0));
  const magnitude2 = Math.sqrt(vec2.reduce((sum, a) => sum + a * a, 0));

  if (magnitude1 === 0 || magnitude2 === 0) return 0;
  return dotProduct / (magnitude1 * magnitude2);
};

/**
 * Calculate living style compatibility score
 * Considers cleanliness and socializing preferences
 */
const calculateLivingStyleScore = (userStyle, profileStyle) => {
  if (!userStyle || !profileStyle) return 50;

  const cleanlinessWeight = 0.5;
  const socializingWeight = 0.5;

  // Cleanliness comparison (0-10 scale)
  const cleanDiff = Math.abs((userStyle.cleanliness || 5) - (profileStyle.cleanliness || 5));
  const cleanScore = Math.max(0, 10 - cleanDiff) * 10; // 0-100

  // Socializing comparison (0-10 scale)
  const socialDiff = Math.abs((userStyle.socializing || 5) - (profileStyle.socializing || 5));
  const socialScore = Math.max(0, 10 - socialDiff) * 10; // 0-100

  return (cleanScore * cleanlinessWeight + socialScore * socializingWeight);
};

/**
 * Calculate interest similarity using Jaccard similarity
 * Measures overlap between two sets of interests
 */
const calculateInterestSimilarity = (userInterests = [], profileInterests = []) => {
  if (!userInterests.length && !profileInterests.length) return 50;
  if (!userInterests.length || !profileInterests.length) return 25;

  const set1 = new Set(userInterests.map(i => i.toLowerCase()));
  const set2 = new Set(profileInterests.map(i => i.toLowerCase()));

  const intersection = [...set1].filter(x => set2.has(x)).length;
  const union = new Set([...set1, ...set2]).size;

  const jaccardSimilarity = union === 0 ? 0 : intersection / union;
  return jaccardSimilarity * 100;
};

/**
 * Calculate budget compatibility
 * Returns score based on overlap of budget ranges
 */
const calculateBudgetCompatibility = (userBudget, profileBudget) => {
  if (!userBudget || !profileBudget) return 50;

  // Parse budget strings like "₹15,000-20,000"
  const parseBudget = (budgetStr) => {
    const nums = budgetStr.match(/\d+,?\d*/g) || [];
    const values = nums.map(n => parseInt(n.replace(',', '')) * 1000);
    return {
      min: values[0] || 0,
      max: values[1] || values[0] || 0,
    };
  };

  const userRange = parseBudget(userBudget);
  const profileRange = parseBudget(profileBudget);

  if (userRange.max === 0 || profileRange.max === 0) return 50;

  // Calculate overlap
  const overlapStart = Math.max(userRange.min, profileRange.min);
  const overlapEnd = Math.min(userRange.max, profileRange.max);
  const overlap = Math.max(0, overlapEnd - overlapStart);

  const userRange_size = userRange.max - userRange.min || 1;
  const profileRange_size = profileRange.max - profileRange.min || 1;

  const overlapPercentage = (overlap / Math.max(userRange_size, profileRange_size)) * 100;
  return Math.min(100, overlapPercentage);
};

/**
 * Calculate quiet hours compatibility
 * Returns score based on preference alignment
 */
const calculateQuietHoursCompatibility = (userQuietHours, profileQuietHours) => {
  if (!userQuietHours || !profileQuietHours) return 50;

  // If both prefer quiet hours or both don't, high compatibility
  if (userQuietHours === profileQuietHours) return 100;

  // If one prefers quiet hours and other doesn't, low compatibility
  return 20;
};

/**
 * Calculate gender preference compatibility
 * Returns score based on gender match
 */
const calculateGenderCompatibility = (userGender, profileGender, userGenderPref) => {
  if (!userGenderPref || userGenderPref === 'all') return 60;
  if (userGenderPref === profileGender) return 100;
  return 20;
};

/**
 * Main matching algorithm - calculates overall compatibility score
 * Returns score between 0-100
 */
export const calculateMatchScore = (userPreferences, profile) => {
  if (!userPreferences || !profile) return 0;

  // Weight distribution
  const weights = {
    budget: 0.20,
    livingStyle: 0.25,
    interests: 0.20,
    quietHours: 0.15,
    gender: 0.10,
    baseScore: 0.10,
  };

  // Calculate individual scores
  const budgetScore = calculateBudgetCompatibility(userPreferences.budget, profile.budget);
  const livingStyleScore = calculateLivingStyleScore(userPreferences.livingStyle, profile.livingStyle);
  const interestsScore = calculateInterestSimilarity(userPreferences.interests, profile.interests);
  const quietHoursScore = calculateQuietHoursCompatibility(
    userPreferences.quietHours,
    profile.livingStyle?.quietHours
  );
  const genderScore = calculateGenderCompatibility(
    userPreferences.gender,
    profile.gender,
    userPreferences.gender
  );

  // Weighted average
  const finalScore = Math.round(
    (budgetScore * weights.budget) +
    (livingStyleScore * weights.livingStyle) +
    (interestsScore * weights.interests) +
    (quietHoursScore * weights.quietHours) +
    (genderScore * weights.gender) +
    (50 * weights.baseScore) // Base score for matching with anyone
  );

  // Round to nearest 5 for cleaner display
  return Math.max(10, Math.min(100, Math.round(finalScore / 5) * 5));
};

/**
 * Get detailed match breakdown
 * Useful for showing users why they matched
 */
export const getMatchBreakdown = (userPreferences, profile) => {
  return {
    budget: calculateBudgetCompatibility(userPreferences.budget, profile.budget),
    livingStyle: calculateLivingStyleScore(userPreferences.livingStyle, profile.livingStyle),
    interests: calculateInterestSimilarity(userPreferences.interests, profile.interests),
    quietHours: calculateQuietHoursCompatibility(
      userPreferences.quietHours,
      profile.livingStyle?.quietHours
    ),
    gender: calculateGenderCompatibility(
      userPreferences.gender,
      profile.gender,
      userPreferences.gender
    ),
  };
};

/**
 * Filter and sort profiles based on user preferences
 */
export const getMatchedProfiles = (profiles, userPreferences) => {
  if (!profiles || !userPreferences) return [];

  return profiles
    .map(profile => ({
      ...profile,
      matchScore: calculateMatchScore(userPreferences, profile),
    }))
    .filter(profile => {
      // Apply hard filters
      if (userPreferences.gender && userPreferences.gender !== 'all' &&
          userPreferences.gender !== profile.gender) {
        return false;
      }

      if (userPreferences.budget && userPreferences.budget !== 'all') {
        const budgetScore = calculateBudgetCompatibility(userPreferences.budget, profile.budget);
        if (budgetScore < 30) return false; // At least some budget overlap
      }

      return true;
    })
    .sort((a, b) => b.matchScore - a.matchScore);
};

/**
 * Get recommendation reason based on match data
 */
export const getRecommendationReason = (matchScore) => {
  if (matchScore >= 90) return '🔥 Excellent match! You two would be perfect roommates.';
  if (matchScore >= 75) return '💚 Great match! Very compatible living preferences.';
  if (matchScore >= 60) return '💙 Good match! Some compatible interests and preferences.';
  if (matchScore >= 45) return '💛 Okay match! You may have some differences.';
  if (matchScore >= 30) return '🤝 Possible match! Could work with some compromise.';
  return '⚠️ Low compatibility. Very different preferences.';
};
