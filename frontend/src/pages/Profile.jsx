import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { pageContainerVariants, itemVariants, cardVariants, headerVariants, inputVariants, buttonVariants, containerVariants } from '../utils/animations';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();
  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-white text-gray-900',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border-gray-200',
    text: isDark ? 'text-white' : 'text-gray-900',
    secondaryText: isDark ? 'text-gray-300' : 'text-gray-600',
    input: isDark ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300',
  }), [isDark]);

  // form local state
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    major: user?.major ?? '',
    bio: user?.bio ?? '',
  });

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Sync form with user when user changes
  useEffect(() => {
    setForm({
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      major: user?.major ?? '',
      bio: user?.bio ?? '',
    });
  }, [user]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const emailIsValid = useMemo(() => {
    return String(form.email).trim() !== '' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
  }, [form.email]);

  const isDirty = useMemo(() => {
    if (!user) return true;
    return (
      (form.name ?? '') !== (user.name ?? '') ||
      (form.email ?? '') !== (user.email ?? '') ||
      (form.phone ?? '') !== (user.phone ?? '') ||
      (form.major ?? '') !== (user.major ?? '') ||
      (form.bio ?? '') !== (user.bio ?? '')
    );
  }, [form, user]);

  const handleSave = async () => {
    // prevent save if no changes or invalid email
    if (!isDirty) return setError('No changes to save.');
    if (!emailIsValid) return setError('Please enter a valid email address.');

    setSaving(true);
    setError('');
    setMessage('');
    try {
      const updated = await updateProfile({
        name: form.name,
        email: form.email,
        phone: form.phone,
        major: form.major,
        bio: form.bio,
      });
      setMessage('Profile updated successfully.');

      // keep message visible briefly, then redirect to dashboard
      setTimeout(() => {
        navigate('/dashboard');
      }, 700);
    } catch (err) {
      setError(err.message || 'Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    // revert to values from user
    setForm({
      name: user?.name ?? '',
      email: user?.email ?? '',
      phone: user?.phone ?? '',
      major: user?.major ?? '',
      bio: user?.bio ?? '',
    });
    setError('');
    setMessage('');

    // redirect to dashboard after cancelling
    navigate('/dashboard');
  };

  return (
    <div className={`min-h-screen py-8 ${themeClasses.container}`}>
      <motion.div 
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"
        variants={pageContainerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <motion.div
          variants={itemVariants}
          className="mb-6"
        >
          <motion.div 
            className="flex items-center justify-between"
            variants={headerVariants}
          >
            <motion.div variants={itemVariants}>
              <motion.h1
                variants={itemVariants}
                className={`text-3xl md:text-4xl font-bold ${themeClasses.text} mb-1`}
              >
                Edit Profile
              </motion.h1>
              <motion.p
                variants={itemVariants}
                className={themeClasses.secondaryText}
              >
                Update your personal information below
              </motion.p>
            </motion.div>
            <motion.div 
              className="hidden sm:flex items-center gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <motion.button
                onClick={() => navigate('/dashboard')}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`text-sm px-3 py-2 rounded-md border ${themeClasses.card} hover:bg-gray-50`}
              >
                Back to Dashboard
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* Profile Card */}
        <motion.div
          className={`${themeClasses.card} rounded-xl shadow-lg overflow-hidden mb-6`}
          variants={cardVariants}
        >
          {/* COVER: gradient with overlay + user info on the left */}
          <motion.div 
            className="relative h-40 md:h-44 bg-gradient-to-r from-indigo-600 to-purple-600"
            whileHover={{ boxShadow: '0 10px 30px rgba(79, 70, 229, 0.2)' }}
          >
            <div className="absolute inset-0 bg-black/30"></div>

            {/* User info placed on cover (left side); avatar overlaps downwards */}
            <motion.div 
              className="absolute left-6 bottom-4 flex items-center gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.5 }}
            >
              <motion.div 
                className="w-28 h-28 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center -mt-12"
                whileHover={{ scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 400 }}
              >
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              </motion.div>

              <motion.div 
                className="text-left text-white drop-shadow-sm"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.5 }}
              >
                <h2 className="text-xl md:text-2xl font-bold leading-tight">{user?.name ?? 'Nikhil kumar'}</h2>
                <p className="text-sm md:text-base opacity-90">{user?.email ?? 'nikhil@gmail.com'}</p>
                <motion.div 
                  className="mt-2 inline-block px-3 py-1 bg-white/10 rounded-full text-xs md:text-sm font-semibold text-white"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2, type: 'spring' }}
                >
                  {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Student'}
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Form content below, with padding adjustment to account for overlapping avatar */}
          <div className="px-6 pb-6 pt-8 -mt-2">
            <motion.div 
              className="mt-0 grid grid-cols-1 md:grid-cols-2 gap-4"
              variants={containerVariants}
            >
              <motion.div variants={inputVariants} custom={0}>
                <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Full Name</label>
                <motion.input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>

              <motion.div variants={inputVariants} custom={1}>
                <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Email</label>
                <motion.input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 ${
                    emailIsValid ? `${themeClasses.input}` : 'bg-red-50 border-red-300 text-gray-900 focus:ring-red-200'
                  }`}
                  whileFocus={{ scale: 1.02 }}
                />
                <motion.p 
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: !emailIsValid ? 1 : 0, y: !emailIsValid ? 0 : -5 }}
                  className="text-xs text-red-600 mt-1"
                >
                  Invalid email
                </motion.p>
              </motion.div>

              <motion.div variants={inputVariants} custom={2}>
                <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Phone</label>
                <motion.input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>

              <motion.div variants={inputVariants} custom={3}>
                <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Major</label>
                <motion.input
                  name="major"
                  type="text"
                  value={form.major}
                  onChange={handleChange}
                  placeholder="Computer Science"
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>

              <motion.div 
                className="md:col-span-2"
                variants={inputVariants}
                custom={4}
              >
                <label className={`block text-sm font-medium ${themeClasses.text} mb-2`}>Bio</label>
                <motion.textarea
                  name="bio"
                  rows="4"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself..."
                  className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none ${themeClasses.input}`}
                  whileFocus={{ scale: 1.02 }}
                />
              </motion.div>
            </motion.div>

            {/* messages */}
            <motion.div 
              className="mt-4"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: message || error ? 1 : 0, y: message || error ? 0 : -10 }}
            >
              {message && <motion.div initial={{ x: -20 }} animate={{ x: 0 }} className="text-sm text-green-600 mb-2">{message}</motion.div>}
              {error && <motion.div initial={{ x: -20 }} animate={{ x: 0 }} className="text-sm text-red-600 mb-2">{error}</motion.div>}
            </motion.div>

            {/* Action Buttons */}
            <motion.div 
              className="mt-6 flex flex-col sm:flex-row sm:justify-end gap-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <motion.button
                onClick={handleCancel}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-5 py-2 ${isDark ? 'bg-gray-700 text-gray-100' : 'bg-gray-100 text-gray-700'} rounded-lg font-semibold hover:bg-gray-200`}
              >
                Cancel
              </motion.button>

              <motion.button
                onClick={handleSave}
                whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(79, 70, 229, 0.2)' }}
                whileTap={{ scale: 0.95 }}
                disabled={saving || !isDirty || !emailIsValid}
                className={`px-5 py-2 font-semibold rounded-lg transition-all ${
                  saving || !isDirty || !emailIsValid
                    ? 'bg-indigo-400 text-white cursor-not-allowed opacity-70'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </motion.button>
            </motion.div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          variants={cardVariants}
          transition={{ delay: 0.2 }}
          className={`${themeClasses.card} rounded-xl shadow-lg p-6`}
        >
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.25 }}
            className={`text-xl font-bold ${themeClasses.text} mb-4`}
          >
            Account Information
          </motion.h3>
          <motion.div 
            className="space-y-3"
            variants={containerVariants}
          >
            <motion.div 
              className="flex justify-between py-3 border-b"
              variants={itemVariants}
              custom={0}
            >
              <span className={themeClasses.secondaryText}>Member Since</span>
              <motion.span 
                className="font-semibold"
                whileHover={{ x: 5 }}
              >
                {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </motion.span>
            </motion.div>
            <motion.div 
              className="flex justify-between py-3 border-b"
              variants={itemVariants}
              custom={1}
            >
              <span className={themeClasses.secondaryText}>Account Status</span>
              <motion.span 
                className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.35, type: 'spring' }}
              >
                Active
              </motion.span>
            </motion.div>
            <motion.div 
              className="flex justify-between py-3"
              variants={itemVariants}
              custom={2}
            >
              <span className={themeClasses.secondaryText}>Last Login</span>
              <motion.span 
                className="font-semibold"
                whileHover={{ x: 5 }}
              >
                Today
              </motion.span>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Profile;