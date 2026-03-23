import { motion, AnimatePresence } from 'framer-motion';
import { useState, useMemo } from 'react';
import { useTheme } from '../context/ThemeContext';
import { containerVariants, itemVariants, cardVariants, pageContainerVariants, buttonVariants, modalVariants, backdropVariants } from '../utils/animations';

const Settings = () => {
  const { isDark } = useTheme();

  // State for notification settings
  const [notificationSettings, setNotificationSettings] = useState({
    email: true,
    push: true,
    eventReminders: true,
    groupActivity: true
  });

  // State for privacy settings
  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: true,
    activityStatus: true,
    searchVisibility: true
  });

  // Modals
  const [passwordModal, setPasswordModal] = useState(false);
  const [twoFAModal, set2FAModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);

  // Form states
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });
  const [deleteConfirm, setDeleteConfirm] = useState('');

  const themeClasses = useMemo(() => ({
    container: isDark ? 'bg-gray-950 text-white' : 'bg-white text-gray-900',
    card: isDark ? 'bg-gray-800 border border-gray-700' : 'bg-white border-gray-200',
    text: isDark ? 'text-white' : 'text-gray-900',
    secondaryText: isDark ? 'text-gray-300' : 'text-gray-600',
    input: isDark ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-300',
  }), [isDark]);

  // Toggle handlers
  const toggleNotification = (key) => {
    setNotificationSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const togglePrivacy = (key) => {
    setPrivacySettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Password change handler
  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) {
      alert('Passwords do not match!');
      return;
    }
    if (passwordForm.new.length < 8) {
      alert('Password must be at least 8 characters long!');
      return;
    }
    alert('Password changed successfully!');
    setPasswordModal(false);
    setPasswordForm({ current: '', new: '', confirm: '' });
  };

  // 2FA handler
  const handleEnable2FA = () => {
    alert('Check your email for 2FA setup instructions!');
    set2FAModal(false);
  };

  // Delete account handler
  const handleDeleteAccount = (e) => {
    e.preventDefault();
    if (deleteConfirm !== 'DELETE') {
      alert('Please type "DELETE" to confirm');
      return;
    }
    alert('Your account has been scheduled for deletion. You have 30 days to cancel.');
    setDeleteModal(false);
    setDeleteConfirm('');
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
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className={`text-4xl font-bold ${themeClasses.text} mb-2`}>Settings</h1>
          <p className={`${themeClasses.secondaryText} text-lg`}>Manage your account preferences and security</p>
        </motion.div>

        {/* Notification Settings */}
        <motion.div variants={cardVariants} className={`${themeClasses.card} rounded-xl shadow-lg p-6 mb-6`}>
          <h3 className={`text-xl font-bold ${themeClasses.text} mb-4`}>🔔 Notifications</h3>
          <div className="space-y-4">
            {[
              { key: 'email', name: 'Email Notifications', description: 'Receive email updates about your activity' },
              { key: 'push', name: 'Push Notifications', description: 'Get notified about new messages and updates' },
              { key: 'eventReminders', name: 'Event Reminders', description: 'Reminders for upcoming events' },
              { key: 'groupActivity', name: 'Group Activity', description: 'Updates from groups you\'ve joined' }
            ].map((setting) => (
              <motion.div key={setting.key} className={`flex items-center justify-between py-3 border-b last:border-b-0 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <div>
                  <p className={`font-medium ${themeClasses.text}`}>{setting.name}</p>
                  <p className={`text-sm ${themeClasses.secondaryText}`}>{setting.description}</p>
                </div>
                <motion.label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={notificationSettings[setting.key]}
                    onChange={() => toggleNotification(setting.key)}
                    className="sr-only peer"
                  />
                  <div className={`w-11 h-6 rounded-full peer ${notificationSettings[setting.key] ? 'bg-indigo-600' : isDark ? 'bg-gray-600' : 'bg-gray-200'} transition-colors`} />
                  <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${notificationSettings[setting.key] ? 'translate-x-5' : ''}`} />
                </motion.label>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Privacy Settings */}
        <motion.div variants={cardVariants} className={`${themeClasses.card} rounded-xl shadow-lg p-6 mb-6`}>
          <h3 className={`text-xl font-bold ${themeClasses.text} mb-4`}>🔒 Privacy</h3>
          <div className="space-y-4">
            {[
              { key: 'profileVisibility', name: 'Profile Visibility', description: 'Control who can see your profile' },
              { key: 'activityStatus', name: 'Activity Status', description: 'Show when you\'re online' },
              { key: 'searchVisibility', name: 'Search Visibility', description: 'Allow others to find you in search' }
            ].map((setting) => (
              <motion.div key={setting.key} className={`flex items-center justify-between py-3 border-b last:border-b-0 ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                <div>
                  <p className={`font-medium ${themeClasses.text}`}>{setting.name}</p>
                  <p className={`text-sm ${themeClasses.secondaryText}`}>{setting.description}</p>
                </div>
                <motion.label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={privacySettings[setting.key]}
                    onChange={() => togglePrivacy(setting.key)}
                    className="sr-only peer"
                  />
                  <div className={`w-11 h-6 rounded-full peer ${privacySettings[setting.key] ? 'bg-indigo-600' : isDark ? 'bg-gray-600' : 'bg-gray-200'} transition-colors`} />
                  <div className={`absolute left-1 top-1 w-4 h-4 bg-white rounded-full transition-transform ${privacySettings[setting.key] ? 'translate-x-5' : ''}`} />
                </motion.label>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Security Settings */}
        <motion.div variants={cardVariants} className={`${themeClasses.card} rounded-xl shadow-lg p-6`}>
          <h3 className={`text-xl font-bold ${themeClasses.text} mb-4`}>🛡️ Security</h3>
          <div className="space-y-3">
            {[
              { title: 'Change Password', desc: 'Update your password regularly', color: 'gray', onClick: () => setPasswordModal(true) },
              { title: 'Two-Factor Authentication', desc: 'Add an extra layer of security', color: 'gray', onClick: () => set2FAModal(true) },
              { title: 'Delete Account', desc: 'Permanently delete your account and data', color: 'red', onClick: () => setDeleteModal(true) }
            ].map((item, idx) => (
              <motion.button
                key={idx}
                onClick={item.onClick}
                variants={buttonVariants}
                custom={idx}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full p-4 text-left border rounded-lg transition-all text-sm ${
                  item.color === 'red'
                    ? `${isDark ? 'border-red-700 hover:bg-red-900/30' : 'border-red-300 hover:bg-red-50'} text-red-600`
                    : `${isDark ? 'border-gray-700 hover:bg-gray-700' : 'border-gray-300 hover:bg-gray-50'} ${themeClasses.text}`
                }`}
              >
                <p className="font-medium">{item.title}</p>
                <p className={`text-xs ${item.color === 'red' ? 'text-red-500' : 'text-gray-600'}`}>{item.desc}</p>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Change Password Modal */}
      <AnimatePresence>
        {passwordModal && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/40" onClick={() => setPasswordModal(false)} />
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <motion.form onSubmit={handlePasswordChange} variants={modalVariants} initial="hidden" animate="visible" exit="hidden" className={`relative ${themeClasses.card} w-full max-w-md rounded-xl shadow-lg p-6 z-10 pointer-events-auto`}>
                <h3 className="text-lg font-semibold mb-4">Change Password</h3>
                <input
                  type="password"
                  placeholder="Current Password"
                  value={passwordForm.current}
                  onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                  className={`w-full p-2 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  required
                />
                <input
                  type="password"
                  placeholder="New Password"
                  value={passwordForm.new}
                  onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                  className={`w-full p-2 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  required
                />
                <input
                  type="password"
                  placeholder="Confirm New Password"
                  value={passwordForm.confirm}
                  onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                  className={`w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${themeClasses.input}`}
                  required
                />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setPasswordModal(false)} className="px-3 py-2 border rounded-md hover:bg-gray-100">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Change</button>
                </div>
              </motion.form>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* 2FA Modal */}
      <AnimatePresence>
        {twoFAModal && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/40" onClick={() => set2FAModal(false)} />
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <motion.div variants={modalVariants} initial="hidden" animate="visible" exit="hidden" className={`relative ${themeClasses.card} w-full max-w-md rounded-xl shadow-lg p-6 z-10 pointer-events-auto`}>
                <h3 className="text-lg font-semibold mb-2">Enable 2FA</h3>
                <p className={`${themeClasses.secondaryText} mb-4 text-sm`}>Secure your account with two-factor authentication. You'll need an authenticator app like Google Authenticator or Authy.</p>
                <div className="bg-gray-100 text-gray-800 p-4 rounded-lg mb-4 text-center text-sm">
                  📱 Scan Code: QR_CODE_HERE
                </div>
                <div className="flex justify-end gap-2">
                  <button onClick={() => set2FAModal(false)} className="px-3 py-2 border rounded-md hover:bg-gray-100">Cancel</button>
                  <button onClick={handleEnable2FA} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Enable</button>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Delete Account Modal */}
      <AnimatePresence>
        {deleteModal && (
          <>
            <motion.div className="fixed inset-0 z-50 bg-black/40" onClick={() => setDeleteModal(false)} />
            <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
              <motion.form onSubmit={handleDeleteAccount} variants={modalVariants} initial="hidden" animate="visible" exit="hidden" className={`relative ${themeClasses.card} w-full max-w-md rounded-xl shadow-lg p-6 z-10 pointer-events-auto`}>
                <h3 className="text-lg font-semibold text-red-600 mb-2">⚠️ Delete Account</h3>
                <p className={`${themeClasses.secondaryText} mb-4 text-sm`}>This action cannot be undone. All your data will be permanently deleted.</p>
                <p className="text-sm mb-4">Type <strong>DELETE</strong> to confirm:</p>
                <input
                  type="text"
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  className={`w-full p-2 border rounded-lg mb-4 focus:outline-none focus:ring-2 focus:ring-red-500 ${themeClasses.input}`}
                  placeholder="DELETE"
                />
                <div className="flex justify-end gap-2">
                  <button type="button" onClick={() => setDeleteModal(false)} className="px-3 py-2 border rounded-md hover:bg-gray-100">Cancel</button>
                  <button type="submit" className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">Delete</button>
                </div>
              </motion.form>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Settings;