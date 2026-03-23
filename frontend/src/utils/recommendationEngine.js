/**
 * Smart Recommendations Engine
 * Provides intelligent suggestions for events, groups, and content
 */

/**
 * Calculate event recommendation score based on user interests
 */
export const calculateEventRecommendationScore = (userInterests, eventTags) => {
  if (!userInterests || !eventTags) return 0;

  const userSet = new Set(userInterests.map(i => i.toLowerCase()));
  const eventSet = new Set(eventTags.map(t => t.toLowerCase()));

  const intersection = [...userSet].filter(x => eventSet.has(x)).length;
  const union = new Set([...userSet, ...eventSet]).size;

  return union === 0 ? 0 : Math.round((intersection / union) * 100);
};

/**
 * Calculate group recommendation score
 */
export const calculateGroupRecommendationScore = (userInterests, groupCategory, groupTags) => {
  let score = 0;

  // Category match
  const categoryMatch = userInterests.some(i => i.toLowerCase() === groupCategory.toLowerCase());
  score += categoryMatch ? 30 : 0;

  // Tags match
  if (groupTags && groupTags.length > 0) {
    const userSet = new Set(userInterests.map(i => i.toLowerCase()));
    const tagMatches = groupTags.filter(tag => userSet.has(tag.toLowerCase())).length;
    score += (tagMatches / Math.max(1, groupTags.length)) * 40;
  }

  // Activity level bonus
  score += 30; // Base recommendation score

  return Math.round(Math.min(100, score));
};

/**
 * Get trending content based on engagement metrics
 */
export const getTrendingContent = (items, metric = 'interactions') => {
  return [...items].sort((a, b) => {
    const aScore = (a.likes || 0) + (a.comments || 0) * 2 + (a.shares || 0) * 3;
    const bScore = (b.likes || 0) + (b.comments || 0) * 2 + (b.shares || 0) * 3;
    return bScore - aScore;
  });
};

/**
 * Get personalized recommendations for a user
 */
export const getPersonalizedRecommendations = (user, content, limit = 5) => {
  if (!user || !content || !user.interests) return [];

  const scored = content.map(item => ({
    ...item,
    recommendationScore: calculateEventRecommendationScore(user.interests, item.tags || []),
  }));

  return scored
    .filter(item => item.recommendationScore > 0)
    .sort((a, b) => b.recommendationScore - a.recommendationScore)
    .slice(0, limit);
};

/**
 * Fuzzy search with typo tolerance
 * Uses Levenshtein distance for typo tolerance
 */
const levenshteinDistance = (str1, str2) => {
  const track = Array(str2.length + 1).fill(null).map(() =>
    Array(str1.length + 1).fill(null)
  );

  for (let i = 0; i <= str1.length; i += 1) {
    track[0][i] = i;
  }
  for (let j = 0; j <= str2.length; j += 1) {
    track[j][0] = j;
  }

  for (let j = 1; j <= str2.length; j += 1) {
    for (let i = 1; i <= str1.length; i += 1) {
      const indicator = str1[i - 1] === str2[j - 1] ? 0 : 1;
      track[j][i] = Math.min(
        track[j][i - 1] + 1,
        track[j - 1][i] + 1,
        track[j - 1][i - 1] + indicator
      );
    }
  }

  return track[str2.length][str1.length];
};

export const fuzzySearch = (items, query, searchFields, tolerance = 2) => {
  if (!query.trim()) return items;

  const lowerQuery = query.toLowerCase();

  return items
    .map(item => ({
      ...item,
      _searchScore: Math.max(
        ...searchFields.map(field => {
          const value = item[field] ? item[field].toString().toLowerCase() : '';

          if (value.includes(lowerQuery)) {
            return 100; // Exact match gets highest score
          }

          const distance = levenshteinDistance(value, lowerQuery);
          return distance <= tolerance ? Math.max(0, 100 - distance * 20) : 0;
        })
      ),
    }))
    .filter(item => item._searchScore > 0)
    .sort((a, b) => b._searchScore - a._searchScore)
    .map(({ _searchScore, ...item }) => item);
};

/**
 * Collaborative filtering - find similar users
 */
export const findSimilarUsers = (currentUser, allUsers) => {
  if (!currentUser || !allUsers) return [];

  const calculateUserSimilarity = (user1, user2) => {
    if (!user1.interests || !user2.interests) return 0;

    const set1 = new Set(user1.interests.map(i => i.toLowerCase()));
    const set2 = new Set(user2.interests.map(i => i.toLowerCase()));

    const intersection = [...set1].filter(x => set2.has(x)).length;
    const union = new Set([...set1, ...set2]).size;

    return union === 0 ? 0 : intersection / union;
  };

  return allUsers
    .filter(user => user.id !== currentUser.id)
    .map(user => ({
      ...user,
      similarityScore: Math.round(calculateUserSimilarity(currentUser, user) * 100),
    }))
    .filter(user => user.similarityScore > 0)
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, 10);
};

/**
 * Smart content ranking - combines multiple ranking signals
 */
export const rankContent = (items, weights = {}) => {
  const defaultWeights = {
    engagement: 0.4, // likes + comments + shares
    recency: 0.3,    // newer items score higher
    quality: 0.3,    // user ratings/quality score
  };

  const finalWeights = { ...defaultWeights, ...weights };

  return items
    .map(item => {
      // Engagement score (0-100)
      const engagement = Math.min(100, ((item.likes || 0) + (item.comments || 0) * 2 + (item.shares || 0) * 3) / 10);

      // Recency score (0-100)
      const ageDays = (Date.now() - new Date(item.createdAt).getTime()) / (1000 * 60 * 60 * 24);
      const recency = Math.max(0, 100 - (ageDays * 5)); // Decreases by 5 points per day

      // Quality score (use provided rating or default to 50)
      const quality = (item.rating || 5) * 10; // Assuming 0-5 rating scale

      // Calculate final score
      const finalScore = (
        engagement * finalWeights.engagement +
        recency * finalWeights.recency +
        quality * finalWeights.quality
      );

      return {
        ...item,
        recommendationScore: Math.round(finalScore),
      };
    })
    .sort((a, b) => b.recommendationScore - a.recommendationScore);
};

/**
 * Content discovery - find related content based on similarity
 */
export const findRelatedContent = (currentItem, allItems, limit = 5) => {
  if (!currentItem || !allItems) return [];

  const calculateContentSimilarity = (item1, item2) => {
    const tagSet1 = new Set((item1.tags || []).map(t => t.toLowerCase()));
    const tagSet2 = new Set((item2.tags || []).map(t => t.toLowerCase()));

    const intersection = [...tagSet1].filter(x => tagSet2.has(x)).length;
    const union = new Set([...tagSet1, ...tagSet2]).size;

    const tagSimilarity = union === 0 ? 0 : intersection / union;

    // Also consider category
    const categorySimilarity = item1.category === item2.category ? 0.3 : 0;

    return (tagSimilarity * 0.7 + categorySimilarity);
  };

  return allItems
    .filter(item => item.id !== currentItem.id)
    .map(item => ({
      ...item,
      relatedScore: calculateContentSimilarity(currentItem, item),
    }))
    .filter(item => item.relatedScore > 0)
    .sort((a, b) => b.relatedScore - a.relatedScore)
    .slice(0, limit)
    .map(({ relatedScore, ...item }) => item);
};
