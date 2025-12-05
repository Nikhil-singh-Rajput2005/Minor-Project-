import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-indigo-600 text-white py-4">
      <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          <Link to="/">MyApp</Link>
        </h1>
        <nav className="space-x-4">
          <Link to="/" className="hover:text-indigo-300">Home</Link>
          <Link to="/dashboard" className="hover:text-indigo-300">Dashboard</Link>
          <Link to="/events" className="hover:text-indigo-300">Events</Link>
          <Link to="/posts" className="hover:text-indigo-300">Posts</Link>
          <Link to="/profile" className="hover:text-indigo-300">Profile</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;