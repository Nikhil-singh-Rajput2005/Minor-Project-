const Dashboard = () => {
  // Static user data (no backend needed)
  const user = {
    name: 'Nikhil Raj',
    email: 'nikhil@gmail.com',
    role: 'student',
    createdAt: '2024-01-15T10:30:00Z'
  };

  const handleLogout = () => {
    alert('Logout clicked! (Static demo)');
  };

  const stats = [
    {
      title: 'Total Events',
      value: '12',
      icon: '📅',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'My Posts',
      value: '8',
      icon: '📝',
      color: 'from-purple-500 to-purple-600',
    },
    {
      title: 'Connections',
      value: '45',
      icon: '👥',
      color: 'from-green-500 to-green-600',
    },
    {
      title: 'Notifications',
      value: '3',
      icon: '🔔',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-xl px-3 py-1 rounded-lg">
                CC
              </div>
              <span className="text-xl font-bold text-gray-800">
                College Connect
              </span>
            </div>

            {/* User Info & Logout */}
            <div className="flex items-center space-x-4">
              <button className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg font-medium">
                Dashboard
              </button>
              <div className="flex items-center space-x-3 border-l pl-4">
                <div className="text-right">
                  <p className="text-sm font-medium text-gray-800">
                    {user.name}
                  </p>
                  <p className="text-xs text-gray-500">{user.email}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Dashboard Content */}
      <div className="bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Welcome Section */}
          <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-4xl font-bold text-gray-900 mb-2">
                  Welcome back, {user.name}! 👋
                </h1>
                <p className="text-gray-600 text-lg">
                  Here's what's happening with your college community today
                </p>
              </div>
              <div className="hidden md:block">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow p-6"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{stat.icon}</div>
                  <div
                    className={`bg-gradient-to-r ${stat.color} text-white px-4 py-2 rounded-lg font-bold text-xl`}
                  >
                    {stat.value}
                  </div>
                </div>
                <h3 className="text-gray-700 font-semibold text-lg">
                  {stat.title}
                </h3>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">⚡</span> Quick Actions
              </h2>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-4 rounded-lg font-medium hover:from-indigo-700 hover:to-purple-700 transition-all">
                  Create New Post
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-all">
                  Browse Events
                </button>
                <button className="w-full bg-gray-100 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-200 transition-all">
                  Find Roommates
                </button>
              </div>
            </div>

            {/* Profile Info */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                <span className="mr-2">👤</span> Profile Information
              </h2>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600 font-medium">Name:</span>
                  <span className="text-gray-900 font-semibold">
                    {user.name}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600 font-medium">Email:</span>
                  <span className="text-gray-900 font-semibold">
                    {user.email}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2 border-b">
                  <span className="text-gray-600 font-medium">Role:</span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-800 capitalize">
                    {user.role}
                  </span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-600 font-medium">Member Since:</span>
                  <span className="text-gray-900 font-semibold">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
              <span className="mr-2">📊</span> Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex items-center p-4 bg-blue-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
                  📅
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    Upcoming Tech Fest 2024
                  </p>
                  <p className="text-sm text-gray-600">
                    Event starts in 3 days • 156 interested
                  </p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all">
                  View
                </button>
              </div>

              <div className="flex items-center p-4 bg-purple-50 rounded-lg">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
                  💬
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    New message from Study Group
                  </p>
                  <p className="text-sm text-gray-600">2 hours ago • Group Chat</p>
                </div>
                <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all">
                  Reply
                </button>
              </div>

              <div className="flex items-center p-4 bg-green-50 rounded-lg">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white text-xl mr-4">
                  ✨
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">
                    Your post got 24 new likes
                  </p>
                  <p className="text-sm text-gray-600">
                    5 hours ago • "Tips for Final Exams"
                  </p>
                </div>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all">
                  View
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;