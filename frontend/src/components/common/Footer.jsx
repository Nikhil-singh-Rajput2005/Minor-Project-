// components/common/Footer.jsx
import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-r from-indigo-700 to-purple-700 text-white py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-xl font-bold mb-4">College Connect</h3>
            <p className="text-indigo-100 text-sm">
              Your all-in-one platform to connect, learn, and grow with your college community.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-indigo-100 text-sm">
              <li><Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link></li>
              <li><Link to="/events" className="hover:text-white transition-colors">Events</Link></li>
              <li><Link to="/posts" className="hover:text-white transition-colors">Posts</Link></li>
              <li><Link to="/groups" className="hover:text-white transition-colors">Groups</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-indigo-100 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Community Guidelines</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-indigo-100 text-sm">
              <li className="flex items-center gap-2">📧 <a href="mailto:support@collegeconnect.com" className="hover:text-white">nikhilsinghrajput8151@gmail.com</a></li>
              <li className="flex items-center gap-2">📱 <a href="tel:+15551234567" className="hover:text-white">+91 8151996852</a></li>
              <li className="flex items-center gap-2">📍Dev Bhoomi Uttarakhand University</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-indigo-100 text-sm">
            © {year} College Connect. All rights reserved.
          </p>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <div className="flex space-x-3">
              <a href="#" aria-label="Facebook" className="text-indigo-100 hover:text-white transition-colors p-2 rounded-md bg-white/5 hover:bg-white/10">
                <span className="text-lg">📘</span>
              </a>
              <a href="#" aria-label="Twitter" className="text-indigo-100 hover:text-white transition-colors p-2 rounded-md bg-white/5 hover:bg-white/10">
                <span className="text-lg">🐦</span>
              </a>
              <a href="#" aria-label="Instagram" className="text-indigo-100 hover:text-white transition-colors p-2 rounded-md bg-white/5 hover:bg-white/10">
                <span className="text-lg">📸</span>
              </a>
              <a href="#" aria-label="LinkedIn" className="text-indigo-100 hover:text-white transition-colors p-2 rounded-md bg-white/5 hover:bg-white/10">
                <span className="text-lg">💼</span>
              </a>
            </div>

            <div className="ml-4 text-sm text-indigo-100 hidden sm:block">
              <span className="mr-2">Built with ❤️</span>
              <span>•</span>
              <a href="#" className="ml-2 hover:text-white transition-colors">Privacy</a>
              <span className="mx-1">·</span>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

