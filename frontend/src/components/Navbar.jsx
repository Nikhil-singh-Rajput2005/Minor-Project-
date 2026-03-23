import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const userMenuRef = useRef(null);
  const searchRef = useRef(null);
  const notificationsRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleToggleMobile = () => setMobileOpen((s) => !s);
  const handleToggleUserMenu = () => setUserMenuOpen((s) => !s);
  const handleToggleSearch = () => {
    setSearchOpen((s) => !s);
    if (!searchOpen) setSearchQuery('');
  };
  const handleToggleNotifications = () => setNotificationsOpen((s) => !s);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) setUserMenuOpen(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setSearchOpen(false);
      if (notificationsRef.current && !notificationsRef.current.contains(e.target)) setNotificationsOpen(false);
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Handle search
  const handleSearch = (q) => {
    setSearchQuery(q);
    if (q.trim().length > 2) {
      navigate(`/search?q=${encodeURIComponent(q)}`);
      setSearchOpen(false);
    }
  };

  // Mock notifications
  const mockNotifications = [
    { id: 1, type: 'event', title: 'Tech Fest is starting soon!', time: '2 hours ago', read: false },
    { id: 2, type: 'post', title: 'Sarah liked your post', time: '4 hours ago', read: false },
    { id: 3, type: 'message', title: 'New message from Study Group', time: '1 day ago', read: true },
  ];
  const unreadCount = mockNotifications.filter(n => !n.read).length;

  const activeClass = isDark 
    ? 'bg-gray-800 text-indigo-400 shadow-sm ring-1 ring-gray-700' 
    : 'bg-indigo-100 text-indigo-700 shadow-sm ring-1 ring-indigo-100';
  const linkClass = `px-3 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors duration-200 ${isDark ? 'text-gray-300 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100'}`;

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/events', label: 'Events' },
    { to: '/posts', label: 'Posts' },
    { to: '/roommates', label: 'Roommates' },
    { to: '/groups', label: 'Groups' }
  ];

  return (
    <nav className={`${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-200'} shadow-md border-b transition-colors duration-200`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo */}
          <div className="flex items-center space-x-4">
            <NavLink to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg px-3 py-1 rounded-lg shadow">
                CC
              </div>
              <div className="hidden sm:block">
                <span className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-800'}`}>College Connect</span>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Connect • Learn • Grow</p>
              </div>
            </NavLink>
          </div>

          {/* Middle: Desktop Navigation */}
          {isAuthenticated && (
            <div className="hidden md:flex items-center space-x-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) => `${linkClass} ${isActive ? activeClass : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  {link.label}
                </NavLink>
              ))}
            </div>
          )}

          {/* Center-right: Search Bar */}
          {isAuthenticated && (
            <div ref={searchRef} className="hidden md:flex items-center mx-4 relative">
              <div className="relative w-64">
                <input
                  type="text"
                  placeholder="Search posts, events, notes..."
                  onChange={(e) => handleSearch(e.target.value)}
                  onFocus={() => setSearchOpen(true)}
                  className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm transition-colors duration-200 ${isDark ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-400' : 'bg-white border-gray-200 text-gray-900'}`}
                  value={searchQuery}
                />
                <svg className={`absolute right-3 top-2.5 w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>

                {/* Search Suggestions */}
                <AnimatePresence>
                  {searchOpen && searchQuery.trim().length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className={`absolute top-full left-0 right-0 mt-2 rounded-lg shadow-lg z-30 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border`}
                    >
                      <div className="p-3 space-y-2">
                        <button onClick={() => navigate(`/posts?search=${searchQuery}`)} className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50'}`}>
                          🔍 Search Posts for "{searchQuery}"
                        </button>
                        <button onClick={() => navigate(`/events?search=${searchQuery}`)} className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50'}`}>
                          🎯 Search Events
                        </button>
                        <button onClick={() => navigate(`/notes?search=${searchQuery}`)} className={`w-full text-left px-3 py-2 rounded-md text-sm transition-colors duration-200 ${isDark ? 'hover:bg-gray-700 text-gray-200' : 'hover:bg-gray-50'}`}>
                          📚 Search Notes
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}

          {/* Right: Actions */}
          <div className="flex items-center space-x-3">
            {/* Theme Toggle - Always Visible */}
            <ThemeToggle />

            {!isAuthenticated ? (
              <div className="hidden md:flex items-center space-x-2">
                <NavLink
                  to="/login"
                  className={({ isActive }) => `${linkClass} ${isActive ? activeClass : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'}`}
                >
                  Login
                </NavLink>
                <NavLink
                  to="/signup"
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                  Sign Up
                </NavLink>
              </div>
            ) : (
              <div className="flex items-center space-x-3">

                {/* Notifications */}
                <div ref={notificationsRef} className="relative">
                  <button
                    onClick={handleToggleNotifications}
                    className={`relative p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors duration-200 ${isDark ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-gray-600 hover:bg-gray-100'}`}
                    aria-label="Notifications"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a2 2 0 10-4 0v1.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.437L2 17h5m8 0a3 3 0 11-6 0h6z" />
                    </svg>
                    {unreadCount > 0 && (
                      <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-semibold">
                        {unreadCount}
                      </span>
                    )}
                  </button>

                  {/* Notifications Dropdown */}
                  <AnimatePresence>
                    {notificationsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className={`absolute right-0 mt-2 w-80 rounded-lg shadow-xl z-30 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border`}
                      >
                        <div className={`p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
                          <h3 className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Notifications</h3>
                        </div>
                        <div className="max-h-96 overflow-y-auto">
                          {mockNotifications.map((notif) => (
                            <div key={notif.id} className={`p-3 border-b cursor-pointer transition-colors duration-200 ${isDark ? `border-gray-700 hover:bg-gray-700 ${!notif.read ? 'bg-gray-700' : ''}` : `border-gray-50 hover:bg-gray-50 ${!notif.read ? 'bg-indigo-50' : ''}`}`}>
                              <div className="flex items-start gap-2">
                                <div className={`w-2 h-2 rounded-full mt-1.5 ${!notif.read ? 'bg-indigo-600' : isDark ? 'bg-gray-500' : 'bg-gray-300'}`}></div>
                                <div className="flex-1">
                                  <p className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-900'}`}>{notif.title}</p>
                                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{notif.time}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className={`p-3 border-t ${isDark ? 'border-gray-700' : 'border-gray-100'} text-center`}>
                          <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">View All Notifications</button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* User Menu */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={handleToggleUserMenu}
                    className={`flex items-center space-x-3 px-2 py-1 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors duration-200 ${isDark ? 'hover:bg-gray-800' : 'hover:bg-gray-100'}`}
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
                    </div>
                    <div className="hidden sm:flex flex-col text-left">
                      <span className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{user?.name}</span>
                      <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{user?.email}</span>
                    </div>
                    <svg
                      className={`w-4 h-4 transform transition-transform ${userMenuOpen ? 'rotate-180' : 'rotate-0'} ${isDark ? 'text-gray-400' : 'text-gray-500'}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.939l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
                    </svg>
                  </button>

                  {userMenuOpen && (
                    <div className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 z-20 ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'}`}>
                      <NavLink to="/profile" className={`block px-4 py-2 text-sm transition-colors duration-200 ${isDark ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                        Profile
                      </NavLink>
                      <NavLink to="/settings" className={`block px-4 py-2 text-sm transition-colors duration-200 ${isDark ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-700 hover:bg-gray-50'}`}>
                        Settings
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className={`w-full text-left px-4 py-2 text-sm transition-colors duration-200 ${isDark ? 'text-red-400 hover:bg-gray-700' : 'text-red-600 hover:bg-gray-50'}`}
                      >
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={handleToggleMobile}
                className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-300 transition-colors duration-200 ${isDark ? 'text-gray-400 hover:bg-gray-800' : 'text-gray-600 hover:bg-gray-100'}`}
              >
                {mobileOpen ? (
                  <svg className="block h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className={`md:hidden ${isDark ? 'bg-gray-900 border-gray-800' : 'bg-white border-gray-100'} border-t transition-colors duration-200`}>
          <div className="px-4 pt-3 pb-4 space-y-1">
            {isAuthenticated ? (
              <>
                {navLinks.map((link) => (
                  <NavLink
                    key={link.to}
                    to={link.to}
                    className={({ isActive }) => `block px-3 py-2 rounded-md transition-colors duration-200 ${isActive ? activeClass : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'}`}
                  >
                    {link.label}
                  </NavLink>
                ))}
                <div className={`border-t pt-3 ${isDark ? 'border-gray-800' : 'border-gray-100'}`}>
                  <div className="px-3 py-2 flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
                    </div>
                    <div>
                      <div className={`text-sm font-medium ${isDark ? 'text-white' : 'text-gray-800'}`}>{user?.name}</div>
                      <div className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{user?.email}</div>
                    </div>
                  </div>
                  <NavLink to="/profile" className={`block px-3 py-2 transition-colors duration-200 ${isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'}`}>
                    Profile
                  </NavLink>
                  <NavLink to="/settings" className={`block px-3 py-2 transition-colors duration-200 ${isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'}`}>
                    Settings
                  </NavLink>
                  <button onClick={handleLogout} className={`w-full text-left px-3 py-2 transition-colors duration-200 ${isDark ? 'text-red-400 hover:bg-gray-800' : 'text-red-600 hover:bg-gray-50'}`}>
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <NavLink to="/login" className={({ isActive }) => `block px-3 py-2 rounded-md transition-colors duration-200 ${isActive ? activeClass : isDark ? 'text-gray-300 hover:bg-gray-800' : 'text-gray-700 hover:bg-gray-50'}`}>
                  Login
                </NavLink>
                <NavLink to="/signup" className={`block px-3 py-2 rounded-md ${isDark ? 'bg-indigo-600 text-white hover:bg-indigo-700' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                  Sign Up
                </NavLink>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;