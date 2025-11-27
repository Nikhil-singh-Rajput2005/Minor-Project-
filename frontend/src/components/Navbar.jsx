import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleToggleMobile = () => setMobileOpen((s) => !s);
  const handleToggleUserMenu = () => setUserMenuOpen((s) => !s);

  // Close user menu on outside click or route change
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setUserMenuOpen(false);
      }
    };
    const handleRouteChange = () => setUserMenuOpen(false);

    document.addEventListener('click', handleClickOutside);
    window.addEventListener('popstate', handleRouteChange);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [location.pathname]);

  const activeClass =
    'bg-indigo-100 text-indigo-700 shadow-sm ring-1 ring-indigo-100';
  const linkClass =
    'px-3 py-2 rounded-md text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-300';

  return (
    <nav className="bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Left: Logo */}
          <div className="flex items-center space-x-4">
            <NavLink to={isAuthenticated ? '/dashboard' : '/'} className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg px-3 py-1 rounded-lg shadow">
                CC
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-semibold text-gray-800">College Connect</span>
                <p className="text-xs text-gray-500">Connect • Learn • Grow</p>
              </div>
            </NavLink>
          </div>

          {/* Middle: Search (desktop) */}
          <div className="flex-1 hidden md:flex justify-center px-4">
            <div className="w-full max-w-md">
              <label htmlFor="header-search" className="sr-only">
                Search
              </label>
              <div className="relative text-gray-600">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                  </svg>
                </span>
                <input
                  id="header-search"
                  name="search"
                  className="block w-full pl-10 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-md text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:bg-white"
                  placeholder="Search courses, posts, or people"
                  type="search"
                  aria-label="Search"
                />
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center space-x-3">
            {/* Desktop Links */}
            <div className="hidden md:flex items-center space-x-2">
              <NavLink to="/dashboard" className={({ isActive }) => `${linkClass} ${isActive ? activeClass : 'text-gray-600 hover:bg-gray-100'}`}>
                Dashboard
              </NavLink>
              {!isAuthenticated && (
                <>
                  <NavLink to="/login" className={({ isActive }) => `${linkClass} ${isActive ? activeClass : 'text-gray-600 hover:bg-gray-100'}`}>
                    Login
                  </NavLink>
                  <NavLink to="/signup" className={({ isActive }) => `${linkClass} ${isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                    Sign Up
                  </NavLink>
                </>
              )}
            </div>

            {isAuthenticated && (
              <div className="flex items-center space-x-3">
                {/* Notifications (placeholder) */}
                <button
                  className="p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300"
                  aria-label="Notifications"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 00-5-5.917V4a2 2 0 10-4 0v1.083A6 6 0 004 11v3.159c0 .538-.214 1.055-.595 1.437L2 17h5m8 0a3 3 0 11-6 0h6z" />
                  </svg>
                </button>

                {/* User block with dropdown */}
                <div className="relative" ref={userMenuRef}>
                  <button
                    onClick={handleToggleUserMenu}
                    aria-haspopup="true"
                    aria-expanded={userMenuOpen}
                    className="flex items-center space-x-3 px-2 py-1 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300 cursor-pointer"
                  >
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
                    </div>
                    <div className="hidden sm:flex flex-col text-left">
                      <span className="text-sm font-medium text-gray-800">{user?.name}</span>
                      <span className="text-xs text-gray-500">{user?.email}</span>
                    </div>

                    <svg
                      className={`w-4 h-4 text-gray-500 transform transition-transform ${userMenuOpen ? 'rotate-180' : 'rotate-0'}`}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.939l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" clipRule="evenodd" />
                    </svg>
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg py-1 z-20">
                      <NavLink to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Profile
                      </NavLink>
                      <NavLink to="/settings" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                        Settings
                      </NavLink>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50"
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
                aria-controls="mobile-menu"
                aria-expanded={mobileOpen}
                className="inline-flex items-center justify-center p-2 rounded-md text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-300"
              >
                <span className="sr-only">Open main menu</span>
                {/* Icon: Hamburger / X */}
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
        <div id="mobile-menu" className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 pt-3 pb-4 space-y-1">
            <NavLink to="/dashboard" className={({ isActive }) => `block px-3 py-2 rounded-md ${isActive ? activeClass : 'text-gray-700 hover:bg-gray-50'}`}>
              Dashboard
            </NavLink>
            {!isAuthenticated && (
              <>
                <NavLink to="/login" className={({ isActive }) => `block px-3 py-2 rounded-md ${isActive ? activeClass : 'text-gray-700 hover:bg-gray-50'}`}>
                  Login
                </NavLink>
                <NavLink to="/signup" className={({ isActive }) => `block px-3 py-2 rounded-md ${isActive ? 'bg-indigo-600 text-white' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
                  Sign Up
                </NavLink>
              </>
            )}

            {isAuthenticated && (
              <>
                <div className="border-t border-gray-100 pt-3">
                  <div className="px-3 py-2 flex items-center space-x-3">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-semibold">
                      {user?.name?.charAt(0)?.toUpperCase() ?? 'U'}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-800">{user?.name}</div>
                      <div className="text-xs text-gray-500">{user?.email}</div>
                    </div>
                  </div>

                  <NavLink to="/profile" className="block px-3 py-2 text-gray-700 hover:bg-gray-50">
                    Profile
                  </NavLink>
                  <button onClick={handleLogout} className="w-full text-left px-3 py-2 text-red-600 hover:bg-gray-50">
                    Logout
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;