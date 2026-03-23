import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { eventsApi } from '../utils/apiCalls';

const Events = () => {
  const { user } = useAuth();
  const { isDark } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [attendingEvents, setAttendingEvents] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch events from API
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        setLoading(true);
        const response = await eventsApi.getAllEvents();
        setEvents(response.data || []);
      } catch (err) {
        console.error('Failed to fetch events:', err);
        setError('Failed to fetch events. Please try again.');
        // Fallback to mock data if API fails
        setEvents([
          {
            id: 1,
            title: 'Tech Fest 2024',
            category: 'tech',
            date: 'Dec 15, 2024',
            time: '10:00 AM',
            location: 'Main Auditorium',
            attendees: 156,
            image: '🎪',
            description: 'Annual technology festival featuring competitions, workshops, and exhibitions'
          },
          {
            id: 2,
            title: 'Inter-College Basketball Tournament',
            category: 'sports',
            date: 'Dec 18, 2024',
            time: '3:00 PM',
            location: 'Sports Complex',
            attendees: 89,
            image: '🏀',
            description: 'Exciting basketball tournament between top colleges'
          },
          {
            id: 3,
            title: 'Cultural Night',
            category: 'cultural',
            date: 'Dec 20, 2024',
            time: '6:00 PM',
            location: 'Open Air Theatre',
            attendees: 234,
            image: '🎭',
            description: 'Celebrate diversity with music, dance, and cultural performances'
          },
          {
            id: 4,
            title: 'Coding Hackathon',
            category: 'tech',
            date: 'Dec 22, 2024',
            time: '9:00 AM',
            location: 'Computer Lab',
            attendees: 67,
            image: '💻',
            description: '24-hour coding marathon with exciting prizes'
          },
          {
            id: 5,
            title: 'Research Symposium',
            category: 'academic',
            date: 'Dec 25, 2024',
            time: '11:00 AM',
            location: 'Conference Hall',
            attendees: 45,
            image: '📚',
            description: 'Present and discuss cutting-edge research projects'
          },
          {
            id: 6,
            title: 'Freshman Mixer',
            category: 'social',
            date: 'Dec 28, 2024',
            time: '5:00 PM',
            location: 'Student Center',
            attendees: 178,
            image: '🎉',
            description: 'Meet and connect with fellow freshmen students'
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const categories = ['all', 'tech', 'sports', 'cultural', 'academic', 'social'];

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
  };

  const categoryVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { delay: i * 0.05, duration: 0.3 },
    }),
  };

  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50',
    heading: isDark ? 'text-white' : 'text-gray-900',
    subheading: isDark ? 'text-gray-300' : 'text-gray-600',
    filterBtn: isDark ? 'bg-gray-800 text-white hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-100',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white',
    cardText: isDark ? 'text-gray-300' : 'text-gray-500',
    eventTitle: isDark ? 'text-white' : 'text-gray-900',
    badge: isDark ? 'bg-indigo-900 text-indigo-200' : 'bg-indigo-100 text-indigo-800',
  }), [isDark]);

  // Handle event registration
  const handleRegisterEvent = async (eventId) => {
    if (!user) {
      alert('Please log in to register for events');
      return;
    }

    try {
      if (attendingEvents.includes(eventId)) {
        await eventsApi.cancelAttendance(eventId);
        setAttendingEvents(prev => prev.filter(id => id !== eventId));
        alert('Unregistered from event');
      } else {
        await eventsApi.attendEvent(eventId);
        setAttendingEvents(prev => [...prev, eventId]);
        alert('Successfully registered for the event!');
      }
    } catch (err) {
      console.error('Failed to update event registration:', err);
      // Fall back to local state update if API fails
      if (attendingEvents.includes(eventId)) {
        setAttendingEvents(prev => prev.filter(id => id !== eventId));
      } else {
        setAttendingEvents(prev => [...prev, eventId]);
      }
    }
  };

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <h1 className={`text-4xl font-bold mb-2 ${themeClasses.heading}`}>Campus Events</h1>
          <p className={`text-lg ${themeClasses.subheading}`}>Discover and join exciting events happening on campus</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-8 flex flex-wrap gap-3"
        >
          {categories.map((category, i) => (
            <motion.button
              key={category}
              custom={i}
              variants={categoryVariants}
              initial="hidden"
              animate="visible"
              onClick={() => setSelectedCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : themeClasses.filterBtn
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </motion.button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                layout
                variants={itemVariants}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className={`rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow cursor-pointer group ${themeClasses.card}`}
              >
                <motion.div
                  className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-8xl overflow-hidden"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {event.image}
                </motion.div>
                
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: index * 0.1 + 0.2 }}
                      className={`px-3 py-1 text-xs font-semibold rounded-full ${themeClasses.badge}`}
                    >
                      {event.category}
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className={`text-sm ${themeClasses.cardText}`}
                    >
                      {event.attendees} interested
                    </motion.span>
                  </div>
                  
                  <motion.h3
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 + 0.15 }}
                    className={`text-xl font-bold mb-2 ${themeClasses.eventTitle}`}
                  >
                    {event.title}
                  </motion.h3>
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                    className={`text-sm mb-4 ${themeClasses.cardText}`}
                  >
                    {event.description}
                  </motion.p>
                  
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: index * 0.1 + 0.25 }}
                    className="space-y-2 mb-4"
                  >
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      {event.date} at {event.time}
                    </div>
                    <div className="flex items-center text-sm text-gray-600">
                      <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {event.location}
                    </div>
                  </motion.div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleRegisterEvent(event.id)}
                  className={`w-full py-2 rounded-lg font-medium transition-colors ${
                    attendingEvents.includes(event.id)
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-indigo-600 text-white hover:bg-indigo-700'
                  }`}
                >
                  {attendingEvents.includes(event.id) ? '✓ Registered' : 'Register Now'}
                </motion.button>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No events found in this category</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Events;