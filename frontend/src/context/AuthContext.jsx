import { createContext, useState, useEffect, useContext, useCallback } from 'react';
import api from '../utils/api';

const AuthContext = createContext();

// Export useAuth hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

// Export AuthProvider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Logout function - wrapped with useCallback to prevent recreating
  const logout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setError(null);
  }, []);

  // Update profile (optimistic update + optional API call)
  const updateProfile = useCallback(
    async (updates = {}) => {
      setLoading(true);
      try {
        const updatedLocal = { ...user, ...updates };
        // optimistic local update
        setUser(updatedLocal);
        localStorage.setItem('user', JSON.stringify(updatedLocal));

        // try to persist to backend if api is available
        if (api && typeof api.put === 'function') {
          try {
            // adapt endpoint if your backend differs (e.g., '/auth/me' or '/users/me')
            const res = await api.put('/users/me', updates);
            const serverUser = res?.data?.user || res?.data;
            if (serverUser) {
              setUser(serverUser);
              localStorage.setItem('user', JSON.stringify(serverUser));
              setLoading(false);
              return serverUser;
            }
          } catch (err) {
            // if backend call fails, keep optimistic update and don't throw
            console.warn(
              'Profile update API call failed, keeping local update',
              err.message
            );
          }
        }

        setLoading(false);
        return updatedLocal;
      } catch (err) {
        setError(err.message || 'Failed to update profile');
        setLoading(false);
        throw err;
      }
    },
    [user]
  );

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');

      if (token && savedUser) {
        try {
          setUser(JSON.parse(savedUser));
          // Optionally verify token with backend
          const response = await api.get('/auth/me');
          if (response.data.success) {
            setUser(response.data.user);
            localStorage.setItem('user', JSON.stringify(response.data.user));
          }
        } catch (err) {
          console.error('Auth check failed:', err);
          logout();
        }
      }
      setLoading(false);
    };

    checkAuth();
  }, [logout]);

  // Signup function
  const signup = async (name, email, password) => {
    try {
      setError(null);
      const response = await api.post('/auth/signup', {
        name,
        email,
        password,
      });

      if (response.data.success) {
        const { accessToken, user } = response.data.data;
        localStorage.setItem('token', accessToken);
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);
        return { success: true };
      }
    } catch (err) {
      let errorMsg = 'Signup failed. Please try again.';
      
      if (err.response?.data?.message) {
        errorMsg = err.response.data.message;
      }
      
      if (err.response?.data?.data?.errors?.length > 0) {
        errorMsg = err.response.data.data.errors[0].message;
      }
      
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  // Login function
  const login = async (email, password) => {
    try {
      setError(null);
      const response = await api.post('/auth/login', {
        email,
        password,
      });

      if (response.data.success) {
        const { accessToken, user } = response.data.data;
        localStorage.setItem('token', accessToken);
        localStorage.setItem('user', JSON.stringify(user));
        setUser(user);
        return { success: true };
      }
    } catch (err) {
      let errorMsg = 'Login failed. Please try again.';
      
      if (err.response?.data?.message) {
        errorMsg = err.response.data.message;
      }
      
      if (err.response?.data?.data?.errors?.length > 0) {
        errorMsg = err.response.data.data.errors[0].message;
      }
      
      setError(errorMsg);
      return { success: false, error: errorMsg };
    }
  };

  const value = {
    user,
    loading,
    error,
    signup,
    login,
    logout,
    updateProfile, // <-- added
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};