import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, User, Lock, Bell, Palette, Info, Shield, Globe, Moon, Sun, LogOut, Save } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

export default function Settings() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('account');
  const [notifications, setNotifications] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  });

  const sections = [
    { id: 'account', label: 'Account', icon: User },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'preferences', label: 'Preferences', icon: Palette },
    { id: 'about', label: 'About', icon: Info },
  ];

  const handleSaveProfile = async () => {
    setLoading(true);
    setMessage(null);
    try {
      await api.put('/user/profile', {
        name: formData.name,
        email: formData.email,
      });
      setMessage({ type: 'success', text: 'Profile updated successfully!' });
      setTimeout(() => setMessage(null), 3000);
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update profile' });
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (formData.newPassword !== formData.confirmPassword) {
      setMessage({ type: 'error', text: 'Passwords do not match' });
      return;
    }

    setLoading(true);
    setMessage(null);
    try {
      await api.put('/user/password', {
        currentPassword: formData.currentPassword,
        newPassword: formData.newPassword,
      });
      setMessage({ type: 'success', text: 'Password updated successfully!' });
      setFormData({
        ...formData,
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      });
      setTimeout(() => setMessage(null), 3000);
    } catch (error: any) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Failed to update password' });
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/signin');
  };

  return (
    <div className="flex h-screen w-full bg-gray-50 dark:bg-[#1a1a1a] text-gray-900 dark:text-gray-100 font-sans overflow-hidden text-[13px] transition-colors duration-200">

      {/* Sidebar */}
      <div className="w-[240px] bg-white dark:bg-gray-800/80 border-r border-gray-200/60 dark:border-gray-700/60 flex flex-col flex-shrink-0 shadow-sm">

        {/* Header */}
        <div className="h-12 px-4 flex items-center border-b border-gray-100 dark:border-gray-700">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#007aff] hover:text-[#0051d5] font-medium text-[13px] transition-colors"
          >
            <ArrowLeft size={16} strokeWidth={2} />
            Back
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-200 ${activeSection === section.id
                ? 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 shadow-sm'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700/50 hover:text-gray-900 dark:hover:text-gray-200'
                }`}
            >
              <section.icon size={16} strokeWidth={2} className={activeSection === section.id ? 'text-[#007aff]' : 'text-gray-400 dark:text-gray-500'} />
              <span className="flex-1 text-left">{section.label}</span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-gray-100 dark:border-gray-700">
          <button onClick={handleLogout} className="flex items-center gap-2 w-full px-3 py-2 rounded-lg text-[13px] font-medium text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200">
            <LogOut size={16} strokeWidth={2} />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-[800px] mx-auto p-8 space-y-6">

          {/* Message Feedback */}
          {message && (
            <div className={`p-3 rounded-lg text-[13px] font-medium ${message.type === 'success' ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 border border-green-200 dark:border-green-800' : 'bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 border border-red-200 dark:border-red-800'}`}>
              {message.text}
            </div>
          )}

          {/* Account Section */}
          {activeSection === 'account' && (
            <>
              <div>
                <h1 className="text-[24px] font-bold text-gray-900 dark:text-gray-100 mb-2">Account</h1>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">Manage your account information</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                  <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wide">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[13px] text-gray-900 dark:text-gray-100 transition-all"
                  />
                </div>

                <div className="p-5">
                  <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wide">Email Address</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[13px] text-gray-900 dark:text-gray-100 transition-all"
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleSaveProfile}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2 bg-[#007aff] text-white rounded-lg text-[13px] font-semibold hover:bg-[#0051d5] shadow-sm transition-all active:scale-95 disabled:opacity-60"
                >
                  <Save size={14} strokeWidth={2} />
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </>
          )}

          {/* Security Section */}
          {activeSection === 'security' && (
            <>
              <div>
                <h1 className="text-[24px] font-bold text-gray-900 dark:text-gray-100 mb-2">Security</h1>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">Manage your password and security settings</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
                <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                  <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wide">Current Password</label>
                  <input
                    type="password"
                    value={formData.currentPassword}
                    onChange={(e) => setFormData({ ...formData, currentPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[13px] text-gray-900 dark:text-gray-100 transition-all font-mono placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                </div>

                <div className="p-5 border-b border-gray-100 dark:border-gray-700">
                  <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wide">New Password</label>
                  <input
                    type="password"
                    value={formData.newPassword}
                    onChange={(e) => setFormData({ ...formData, newPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[13px] text-gray-900 dark:text-gray-100 transition-all font-mono placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                </div>

                <div className="p-5">
                  <label className="block text-[11px] text-gray-500 dark:text-gray-400 font-medium mb-2 uppercase tracking-wide">Confirm New Password</label>
                  <input
                    type="password"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 focus:bg-white dark:focus:bg-gray-600 focus:border-[#007aff] focus:ring-2 focus:ring-[#007aff]/20 outline-none text-[13px] text-gray-900 dark:text-gray-100 transition-all font-mono placeholder:text-gray-400 dark:placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-1">Two-Factor Authentication</h3>
                    <p className="text-[11px] text-gray-500 dark:text-gray-400">Add an extra layer of security to your account</p>
                  </div>
                  <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-[12px] font-semibold hover:bg-gray-200 dark:hover:bg-gray-600 transition-all">
                    Enable
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={handleUpdatePassword}
                  disabled={loading}
                  className="flex items-center gap-2 px-6 py-2 bg-[#007aff] text-white rounded-lg text-[13px] font-semibold hover:bg-[#0051d5] shadow-sm transition-all active:scale-95 disabled:opacity-60"
                >
                  <Save size={14} strokeWidth={2} />
                  {loading ? 'Updating...' : 'Update Password'}
                </button>
              </div>
            </>
          )}

          {/* Preferences Section */}
          {activeSection === 'preferences' && (
            <>
              <div>
                <h1 className="text-[24px] font-bold text-gray-900 dark:text-gray-100 mb-2">Preferences</h1>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">Customize your experience</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden divide-y divide-gray-100 dark:divide-gray-700">

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                        {theme === 'light' ? <Sun size={16} className="text-gray-700 dark:text-gray-300" /> : <Moon size={16} className="text-gray-700 dark:text-gray-300" />}
                      </div>
                      <div>
                        <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-0.5">Theme</h3>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">Choose your preferred theme</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                      <button
                        onClick={() => setTheme('light')}
                        className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all ${theme === 'light' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm' : 'text-gray-600 dark:text-gray-400'
                          }`}
                      >
                        Light
                      </button>
                      <button
                        onClick={() => setTheme('dark')}
                        className={`px-3 py-1 rounded-md text-[12px] font-medium transition-all ${theme === 'dark' ? 'bg-white dark:bg-gray-600 text-gray-900 dark:text-gray-100 shadow-sm' : 'text-gray-600 dark:text-gray-400'
                          }`}
                      >
                        Dark
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                        <Bell size={16} className="text-gray-700 dark:text-gray-300" />
                      </div>
                      <div>
                        <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-0.5">Notifications</h3>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">Enable push notifications</p>
                      </div>
                    </div>
                    <button
                      onClick={() => setNotifications(!notifications)}
                      className={`w-12 h-6 rounded-full transition-all relative ${notifications ? 'bg-[#007aff]' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                    >
                      <div className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-all ${notifications ? 'left-[26px]' : 'left-0.5'
                        }`} />
                    </button>
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                        <Globe size={16} className="text-gray-700 dark:text-gray-300" />
                      </div>
                      <div>
                        <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-0.5">Language</h3>
                        <p className="text-[11px] text-gray-500 dark:text-gray-400">Select your language</p>
                      </div>
                    </div>
                    <select className="px-3 py-1.5 bg-gray-100 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg text-[12px] font-medium text-gray-700 dark:text-gray-300 outline-none cursor-pointer">
                      <option>English</option>
                      <option>Português</option>
                      <option>Español</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* About Section */}
          {activeSection === 'about' && (
            <>
              <div>
                <h1 className="text-[24px] font-bold text-gray-900 dark:text-gray-100 mb-2">About</h1>
                <p className="text-[13px] text-gray-500 dark:text-gray-400">Information about Passwd</p>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#007aff] to-[#5856d6] shadow-lg flex items-center justify-center">
                  <Lock size={32} className="text-white" strokeWidth={2.5} />
                </div>
                <h2 className="text-[20px] font-bold text-gray-900 dark:text-gray-100 mb-2">Passwd</h2>
                <p className="text-[13px] text-gray-500 dark:text-gray-400 mb-6">A secure password manager</p>

                <div className="space-y-2 text-[12px] text-gray-600 dark:text-gray-400">
                  <div className="flex justify-between py-2 px-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="font-medium">Version</span>
                    <span className="text-gray-500 dark:text-gray-400">1.0.0</span>
                  </div>
                  <div className="flex justify-between py-2 px-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="font-medium">Build</span>
                    <span className="text-gray-500 dark:text-gray-400">2026.01.05</span>
                  </div>
                  <div className="flex justify-between py-2 px-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <span className="font-medium">License</span>
                    <span className="text-gray-500 dark:text-gray-400">MIT</span>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-5">
                <h3 className="text-[13px] font-semibold text-gray-900 dark:text-gray-100 mb-3">Support</h3>
                <div className="space-y-2">
                  <a href="#" className="block text-[13px] text-[#007aff] hover:underline">Documentation</a>
                  <a href="#" className="block text-[13px] text-[#007aff] hover:underline">Privacy Policy</a>
                  <a href="#" className="block text-[13px] text-[#007aff] hover:underline">Terms of Service</a>
                </div>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
}
