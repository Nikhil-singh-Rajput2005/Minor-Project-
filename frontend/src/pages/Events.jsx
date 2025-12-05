import { useState } from 'react';
import { motion } from 'framer-motion';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  
  const categories = ['all', 'tech', 'sports', 'cultural', 'academic', 'social'];
  
  const events = [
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
  ];

  const filteredEvents = selectedCategory === 'all' 
    ? events 
    : events.filter(event => event.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Campus Events</h1>
          <p className="text-gray-600 text-lg">Discover and join exciting events happening on campus</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex flex-wrap gap-3"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </motion.div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredEvents.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <div className="h-48 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-8xl">
                {event.image}
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-3 py-1 bg-indigo-100 text-indigo-800 text-xs font-semibold rounded-full">
                    {event.category}
                  </span>
                  <span className="text-sm text-gray-500">{event.attendees} interested</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{event.description}</p>
                
                <div className="space-y-2 mb-4">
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
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-indigo-600 text-white py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                  Register Now
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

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