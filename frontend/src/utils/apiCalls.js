import api from './api';

// Posts API calls
export const postsApi = {
  getAllPosts: () => api.get('/posts/all'),
  createPost: (data) => api.post('/posts', data),
  getPostById: (id) => api.get(`/posts/${id}`),
  updatePost: (id, data) => api.put(`/posts/${id}`, data),
  deletePost: (id) => api.delete(`/posts/${id}`),
  likePost: (id) => api.post(`/posts/${id}/like`),
  commentOnPost: (id, data) => api.post(`/posts/${id}/comment`, data),
};

// Events API calls
export const eventsApi = {
  getAllEvents: () => api.get('/events/all'),
  createEvent: (data) => api.post('/events', data),
  getEventById: (id) => api.get(`/events/${id}`),
  attendEvent: (id) => api.post(`/events/${id}/attend`),
  cancelAttendance: (id) => api.post(`/events/${id}/cancel`),
  deleteEvent: (id) => api.delete(`/events/${id}`),
};

// Notes API calls
export const notesApi = {
  getAllNotes: (params) => api.get('/notes/all', { params }),
  createNote: (data) => api.post('/notes', data),
  getNoteById: (id) => api.get(`/notes/${id}`),
  updateNote: (id, data) => api.put(`/notes/${id}`, data),
  deleteNote: (id) => api.delete(`/notes/${id}`),
  downloadNote: (id) => api.post(`/notes/${id}/download`),
};

// Marketplace API calls
export const marketplaceApi = {
  getAllItems: (params) => api.get('/marketplace/all', { params }),
  createItem: (data) => api.post('/marketplace', data),
  getItemById: (id) => api.get(`/marketplace/${id}`),
  updateItem: (id, data) => api.put(`/marketplace/${id}`, data),
  deleteItem: (id) => api.delete(`/marketplace/${id}`),
  toggleForSale: (id) => api.post(`/marketplace/${id}/toggle`),
};

// Groups API calls
export const groupsApi = {
  getAllGroups: () => api.get('/groups/all'),
  createGroup: (data) => api.post('/groups', data),
  getGroupById: (id) => api.get(`/groups/${id}`),
  joinGroup: (id) => api.post(`/groups/${id}/join`),
  leaveGroup: (id) => api.post(`/groups/${id}/leave`),
  updateGroup: (id, data) => api.put(`/groups/${id}`, data),
  deleteGroup: (id) => api.delete(`/groups/${id}`),
};

// Roommates API calls
export const roommatesApi = {
  getAllProfiles: () => api.get('/roommates/profiles'),
  getMatches: () => api.get('/roommates/matches'),
  addToFavorites: (id) => api.post(`/roommates/${id}/favorite`),
  removeFromFavorites: (id) => api.post(`/roommates/${id}/unfavorite`),
  getFavorites: () => api.get('/roommates/favorites'),
  savePreferences: (data) => api.post('/roommates/preferences', data),
};

// Search API calls
export const searchApi = {
  globalSearch: (query) => api.get('/search', { params: { q: query } }),
  advancedSearch: (params) => api.get('/search/advanced', { params }),
  getTrending: () => api.get('/search/trending'),
};

// Users API calls
export const usersApi = {
  getCurrentUser: () => api.get('/users/me'),
  getUserById: (id) => api.get(`/users/${id}`),
  updateProfile: (data) => api.put('/users/me', data),
  updateSettings: (data) => api.put('/users/me/settings', data),
  saveRoommatePreferences: (data) => api.put('/users/me/roommate-preferences', data),
  discoverUsers: () => api.get('/users/discover/all'),
};
