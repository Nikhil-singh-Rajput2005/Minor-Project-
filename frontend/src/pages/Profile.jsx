import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Edit Profile</h1>
              <p className="text-gray-600">Update your personal information below</p>
            </div>
            <div className="hidden sm:flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="text-sm px-3 py-2 rounded-md border border-gray-200 bg-white hover:bg-gray-50"
              >
                Back to Dashboard
              </button>
            </div>
          </div>
        </motion.div>

        {/* Profile Card */}
        <motion.div className="bg-white rounded-xl shadow-lg overflow-hidden mb-6" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          {/* COVER: gradient with overlay + user info on the left */}
          <div className="relative h-40 md:h-44 bg-gradient-to-r from-indigo-600 to-purple-600">
            {/* subtle dark overlay to improve text contrast */}
            <div className="absolute inset-0 bg-black/30"></div>

            {/* User info placed on cover (left side); avatar overlaps downwards */}
            <div className="absolute left-6 bottom-4 flex items-center gap-4">
              <div className="w-28 h-28 rounded-full bg-white border-4 border-white shadow-lg flex items-center justify-center -mt-12">
                <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold">
                  {user?.name?.charAt(0)?.toUpperCase() || 'U'}
                </div>
              </div>

              <div className="text-left text-white drop-shadow-sm">
                <h2 className="text-xl md:text-2xl font-bold leading-tight">{user?.name ?? 'Nikhil kumar'}</h2>
                <p className="text-sm md:text-base opacity-90">{user?.email ?? 'nikhil@gmail.com'}</p>
                <div className="mt-2 inline-block px-3 py-1 bg-white/10 rounded-full text-xs md:text-sm font-semibold text-white">
                  {user?.role ? user.role.charAt(0).toUpperCase() + user.role.slice(1) : 'Student'}
                </div>
              </div>
            </div>
          </div>

          {/* Form content below, with padding adjustment to account for overlapping avatar */}
          <div className="px-6 pb-6 pt-8 -mt-2">
            <div className="mt-0 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                <input
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={`w-full p-3 border rounded-lg focus:ring-2 ${
                    emailIsValid ? 'border-gray-300 focus:ring-indigo-500' : 'border-red-300 focus:ring-red-200'
                  }`}
                />
                {!emailIsValid && <p className="text-xs text-red-600 mt-1">Invalid email</p>}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+91 9876543210"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Major</label>
                <input
                  name="major"
                  type="text"
                  value={form.major}
                  onChange={handleChange}
                  placeholder="Computer Science"
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  name="bio"
                  rows="4"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Tell us about yourself..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 resize-none"
                />
              </div>
            </div>

            {/* messages */}
            <div className="mt-4">
              {message && <div className="text-sm text-green-600 mb-2">{message}</div>}
              {error && <div className="text-sm text-red-600 mb-2">{error}</div>}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row sm:justify-end gap-3">
              <motion.button
                onClick={handleCancel}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="px-5 py-2 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200"
              >
                Cancel
              </motion.button>

              <motion.button
                onClick={handleSave}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={saving || !isDirty || !emailIsValid}
                className={`px-5 py-2 font-semibold rounded-lg ${
                  saving || !isDirty || !emailIsValid
                    ? 'bg-indigo-400 text-white cursor-not-allowed opacity-70'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700'
                }`}
              >
                {saving ? 'Saving...' : 'Save Changes'}
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h3 className="text-xl font-bold text-gray-900 mb-4">Account Information</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-3 border-b">
              <span className="text-gray-600">Member Since</span>
              <span className="font-semibold">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
            </div>
            <div className="flex justify-between py-3 border-b">
              <span className="text-gray-600">Account Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">Active</span>
            </div>
            <div className="flex justify-between py-3">
              <span className="text-gray-600">Last Login</span>
              <span className="font-semibold">Today</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Profile;