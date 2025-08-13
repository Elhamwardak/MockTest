import React, { useState, useEffect } from 'react';
import { Outlet, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  FiBarChart, 
  FiFileText, 
  FiTrendingUp, 
  FiAward, 
  FiMenu, 
  FiBell, 
  FiUser, 
  FiLogOut, 
  FiBookOpen, 
  FiClock,
  FiSettings,
  FiMoon,
  FiSun,
  FiVolume2,
  FiVolumeX,
  FiEye,
  FiEyeOff,
  FiGlobe
} from 'react-icons/fi';

const StudentLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [showFab, setShowFab] = useState(false);
  const [fabMenuOpen, setFabMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [darkModeOn, setDarkModeOn] = useState(false);
  const [notificationsOn, setNotificationsOn] = useState(true);
  const [privacyOn, setPrivacyOn] = useState(false);
  const [highContrastOn, setHighContrastOn] = useState(false);
  const [soundEffectsOn, setSoundEffectsOn] = useState(true);
  const [language, setLanguage] = useState('English');
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  // Handle responsive behavior - same as Admin121.jsx
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
      setShowFab(window.innerHeight < window.innerWidth * 0.5); // Show FAB when height is less than half of width
      if (window.innerWidth >= 1024) {
        setSidebarOpen(true);
      } else {
        setSidebarOpen(false);
        setSidebarCollapsed(false); // Reset collapse state on mobile
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Initialize theme from saved preference or system setting
  useEffect(() => {
    try {
      const storedTheme = localStorage.getItem('theme');
      if (storedTheme === 'dark' || storedTheme === 'light') {
        setDarkModeOn(storedTheme === 'dark');
        return;
      }
    } catch {}
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    setDarkModeOn(prefersDark);
  }, []);

  // Apply/remove global dark class and persist preference
  useEffect(() => {
    const rootEl = document.documentElement;
    if (darkModeOn) {
      rootEl.classList.add('dark');
      try { localStorage.setItem('theme', 'dark'); } catch {}
    } else {
      rootEl.classList.remove('dark');
      try { localStorage.setItem('theme', 'light'); } catch {}
    }
  }, [darkModeOn]);

  // Mock notifications data for student layout
  useEffect(() => {
    // Set some mock notifications for demonstration
    setNotifications([
      {
        id: 1,
        title: 'New Test Available',
        message: 'A new practice test has been added to your course.',
        type: 'info',
        isRead: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 30) // 30 minutes ago
      },
      {
        id: 2,
        title: 'Test Reminder',
        message: 'You have a scheduled test tomorrow at 10:00 AM.',
        type: 'warning',
        isRead: false,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2) // 2 hours ago
      },
      {
        id: 3,
        title: 'Certificate Ready',
        message: 'Your course completion certificate is ready for download.',
        type: 'success',
        isRead: true,
        createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24) // 1 day ago
      }
    ]);
    setUnreadCount(2);
  }, []);

  const navigation = [
    { name: 'Dashboard', path: '/student', icon: <FiBarChart size={20} /> },
    { name: 'Available Tests', path: '/student/tests', icon: <FiFileText size={20} /> },
    { name: 'Test History', path: '/student/history', icon: <FiTrendingUp size={20} /> },
    { name: 'Certificates', path: '/student/certificates', icon: <FiAward size={20} /> },
    { name: 'Profile', path: '/student/profile', icon: <FiUser size={20} /> }
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getPageTitle = () => {
    const currentNav = navigation.find(nav => nav.path === location.pathname);
    return currentNav ? currentNav.name : 'Student Portal';
  };

  const getTimeAgo = (timestamp) => {
    const now = new Date();
    const notificationTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - notificationTime) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} days ago`;
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Mobile Sidebar Overlay - same pattern as Admin121.jsx */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Settings Sidebar Backdrop */}
      {settingsOpen && (
        <div
          className="fixed inset-0 z-50 transition-opacity duration-300"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setSettingsOpen(false)}
        ></div>
      )}

      {/* Settings Sidebar (Drawer) */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ${settingsOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ willChange: 'transform' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--secondary-300)', background: 'linear-gradient(to right, var(--secondary-100), var(--secondary-50))', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FiSettings style={{ color: 'var(--secondary-600)', fontSize: '1.5rem' }} />
            <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--secondary-800)' }}>Settings</span>
          </div>
          <button
            style={{ color: 'var(--secondary-500)', padding: '8px', borderRadius: '9999px', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setSettingsOpen(false)}
            aria-label="Close settings sidebar"
          >
            <svg style={{ height: '24px', width: '24px' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div style={{ background: 'var(--secondary-100)', height: '100%', overflowY: 'auto', padding: '24px' }}>
          {/* General Settings */}
          <div style={{ color: 'var(--secondary-600)', background: 'var(--secondary-50)', borderRadius: '0.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '24px', padding: '16px' }}>
            <h3 style={{ fontWeight: 600, color: 'var(--secondary-800)', marginBottom: '8px' }}>General Settings</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--secondary-500)' }}>Configure your student portal preferences here.</p>
          </div>
          
          {/* Dark Mode Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.75rem', background: 'var(--secondary-50)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '16px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {darkModeOn ? <FiMoon style={{ color: 'var(--primary-600)', fontSize: '1.25rem' }} /> : <FiSun style={{ color: 'var(--warning-500)', fontSize: '1.25rem' }} />}
              <span style={{ color: 'var(--secondary-800)', fontWeight: 500 }}>Dark Mode</span>
            </div>
            <button
              onClick={() => setDarkModeOn(!darkModeOn)}
              style={{ position: 'relative', width: '64px', height: '32px', borderRadius: '9999px', padding: '4px', display: 'flex', alignItems: 'center', background: darkModeOn ? 'linear-gradient(to right, var(--primary-500), var(--primary-600))' : 'linear-gradient(to right, var(--secondary-300), var(--secondary-200))', border: 'none', boxShadow: darkModeOn ? '0 2px 8px var(--primary-200)' : 'var(--shadow-sm)', transition: 'all 0.3s' }}
            >
              <div style={{ background: 'var(--secondary-50)', width: '24px', height: '24px', borderRadius: '9999px', boxShadow: 'var(--shadow-sm)', transform: darkModeOn ? 'translateX(32px)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                {darkModeOn ? <FiMoon style={{ color: 'var(--primary-600)', fontSize: '1rem' }} /> : <FiSun style={{ color: 'var(--warning-500)', fontSize: '1rem' }} />}
              </div>
            </button>
          </div>

          {/* Notifications Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.75rem', background: 'var(--secondary-50)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '16px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FiBell style={{ color: 'var(--success-600)', fontSize: '1.25rem' }} />
              <span style={{ color: 'var(--secondary-800)', fontWeight: 500 }}>Notifications</span>
            </div>
            <button
              onClick={() => setNotificationsOn(!notificationsOn)}
              style={{ position: 'relative', width: '64px', height: '32px', borderRadius: '9999px', padding: '4px', display: 'flex', alignItems: 'center', background: notificationsOn ? 'linear-gradient(to right, var(--success-500), var(--success-600))' : 'linear-gradient(to right, var(--secondary-300), var(--secondary-200))', border: 'none', boxShadow: notificationsOn ? '0 2px 8px var(--success-200)' : 'var(--shadow-sm)', transition: 'all 0.3s' }}
            >
              <div style={{ background: 'var(--secondary-50)', width: '24px', height: '24px', borderRadius: '9999px', boxShadow: 'var(--shadow-sm)', transform: notificationsOn ? 'translateX(32px)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                <FiBell style={{ color: 'var(--success-600)', fontSize: '1rem' }} />
              </div>
            </button>
          </div>

          {/* Language Setting */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.75rem', background: 'var(--secondary-50)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '16px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FiGlobe style={{ color: 'var(--purple-600)', fontSize: '1.25rem' }} />
              <span style={{ color: 'var(--secondary-800)', fontWeight: 500 }}>Language</span>
            </div>
            <select value={language} onChange={e => setLanguage(e.target.value)} style={{ padding: '4px 12px', border: '1px solid var(--secondary-400)', borderRadius: '0.375rem', fontSize: '0.875rem', outline: 'none', background: 'var(--secondary-50)', color: 'var(--secondary-800)' }}>
              <option>English</option>
              <option>Spanish</option>
              <option>French</option>
            </select>
          </div>

          {/* Privacy Setting */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.75rem', background: 'var(--secondary-50)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '16px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FiEyeOff style={{ color: 'var(--danger-600)', fontSize: '1.25rem' }} />
              <span style={{ color: 'var(--secondary-800)', fontWeight: 500 }}>Privacy Mode</span>
            </div>
            <button
              onClick={() => setPrivacyOn(!privacyOn)}
              style={{ position: 'relative', width: '64px', height: '32px', borderRadius: '9999px', padding: '4px', display: 'flex', alignItems: 'center', background: privacyOn ? 'linear-gradient(to right, var(--danger-500), var(--danger-600))' : 'linear-gradient(to right, var(--secondary-300), var(--secondary-200))', border: 'none', boxShadow: privacyOn ? '0 2px 8px var(--danger-200)' : 'var(--shadow-sm)', transition: 'all 0.3s' }}
            >
              <div style={{ background: 'var(--secondary-50)', width: '24px', height: '24px', borderRadius: '9999px', boxShadow: 'var(--shadow-sm)', transform: privacyOn ? 'translateX(32px)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                <FiEyeOff style={{ color: 'var(--danger-600)', fontSize: '1rem' }} />
              </div>
            </button>
          </div>

          {/* High Contrast Setting */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.75rem', background: 'var(--secondary-50)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '16px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <FiEye style={{ color: 'var(--warning-600)', fontSize: '1.25rem' }} />
              <span style={{ color: 'var(--secondary-800)', fontWeight: 500 }}>High Contrast</span>
            </div>
            <button
              onClick={() => setHighContrastOn(!highContrastOn)}
              style={{ position: 'relative', width: '64px', height: '32px', borderRadius: '9999px', padding: '4px', display: 'flex', alignItems: 'center', background: highContrastOn ? 'linear-gradient(to right, var(--warning-500), var(--warning-600))' : 'linear-gradient(to right, var(--secondary-300), var(--secondary-200))', border: 'none', boxShadow: highContrastOn ? '0 2px 8px var(--warning-200)' : 'var(--shadow-sm)', transition: 'all 0.3s' }}
            >
              <div style={{ background: 'var(--secondary-50)', width: '24px', height: '24px', borderRadius: '9999px', boxShadow: 'var(--shadow-sm)', transform: highContrastOn ? 'translateX(32px)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                <FiEye style={{ color: 'var(--warning-600)', fontSize: '1rem' }} />
              </div>
            </button>
          </div>

          {/* Sound Effects Setting */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: '0.75rem', background: 'var(--secondary-50)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '16px', padding: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {soundEffectsOn ? <FiVolume2 style={{ color: 'var(--primary-600)', fontSize: '1.25rem' }} /> : <FiVolumeX style={{ color: 'var(--primary-600)', fontSize: '1.25rem' }} />}
              <span style={{ color: 'var(--secondary-800)', fontWeight: 500 }}>Sound Effects</span>
            </div>
            <button
              onClick={() => setSoundEffectsOn(!soundEffectsOn)}
              style={{ position: 'relative', width: '64px', height: '32px', borderRadius: '9999px', padding: '4px', display: 'flex', alignItems: 'center', background: soundEffectsOn ? 'linear-gradient(to right, var(--primary-500), var(--primary-600))' : 'linear-gradient(to right, var(--secondary-300), var(--secondary-200))', border: 'none', boxShadow: soundEffectsOn ? '0 2px 8px var(--primary-200)' : 'var(--shadow-sm)', transition: 'all 0.3s' }}
            >
              <div style={{ background: 'var(--secondary-50)', width: '24px', height: '24px', borderRadius: '9999px', boxShadow: 'var(--shadow-sm)', transform: soundEffectsOn ? 'translateX(32px)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s' }}>
                {soundEffectsOn ? <FiVolume2 style={{ color: 'var(--primary-600)', fontSize: '1rem' }} /> : <FiVolumeX style={{ color: 'var(--primary-600)', fontSize: '1rem' }} />}
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Notifications Sidebar Backdrop */}
      {notificationsOpen && (
        <div
          className="fixed inset-0 z-50 transition-opacity duration-300"
          style={{ background: 'rgba(0,0,0,0.5)' }}
          onClick={() => setNotificationsOpen(false)}
        ></div>
      )}

      {/* Notifications Sidebar (Drawer) */}
      <div
        className={`fixed top-0 right-0 h-full w-80 max-w-full bg-white shadow-2xl z-50 transform transition-transform duration-300 ${notificationsOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ willChange: 'transform' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--secondary-300)', background: 'linear-gradient(to right, var(--secondary-100), var(--secondary-50))', padding: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <FiBell style={{ color: 'var(--success-600)', fontSize: '1.5rem' }} />
            <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: 'var(--secondary-800)' }}>
              Notifications {unreadCount > 0 && `(${unreadCount})`}
            </span>
          </div>
          <button
            style={{ color: 'var(--secondary-500)', padding: '8px', borderRadius: '9999px', background: 'none', border: 'none', cursor: 'pointer' }}
            onClick={() => setNotificationsOpen(false)}
            aria-label="Close notifications sidebar"
          >
            <svg style={{ height: '24px', width: '24px' }} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div style={{ background: 'var(--secondary-100)', height: '100%', overflowY: 'auto', padding: '24px' }}>
          {/* Notifications Header */}
          <div style={{ color: 'var(--secondary-600)', background: 'var(--secondary-50)', borderRadius: '0.5rem', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--secondary-300)', marginBottom: '24px', padding: '16px' }}>
            <h3 style={{ fontWeight: 600, color: 'var(--secondary-800)', marginBottom: '8px' }}>Recent Notifications</h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--secondary-500)' }}>Stay updated with your learning progress and test schedules.</p>
          </div>
          
          {/* No Notifications */}
          {notifications.length === 0 && (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '32px', textAlign: 'center' }}>
              <FiBell style={{ fontSize: '3rem', color: 'var(--secondary-400)', marginBottom: '16px' }} />
              <div style={{ fontSize: '1rem', fontWeight: '500', color: 'var(--secondary-800)', marginBottom: '8px' }}>No notifications yet</div>
              <div style={{ fontSize: '0.875rem', color: 'var(--secondary-500)' }}>You're all caught up! New notifications will appear here.</div>
            </div>
          )}
          
          {/* Dynamic Notifications */}
          {notifications.map((notification) => {
            const getNotificationIcon = (type) => {
              switch (type) {
                case 'success':
                  return { icon: FiAward, gradient: 'linear-gradient(135deg, #22c55e, #16a34a)' };
                case 'warning':
                  return { icon: FiClock, gradient: 'linear-gradient(135deg, #f59e42, #ea580c)' };
                case 'info':
                default:
                  return { icon: FiBell, gradient: 'linear-gradient(135deg, #3b82f6, #2563eb)' };
              }
            };

            const { icon: IconComponent, gradient } = getNotificationIcon(notification.type);
            
            return (
              <div 
                key={notification.id} 
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '12px', 
                  borderRadius: '0.75rem', 
                  background: notification.isRead ? 'var(--secondary-50)' : 'var(--primary-50)', 
                  boxShadow: 'var(--shadow-sm)', 
                  border: notification.isRead ? '1px solid var(--secondary-300)' : '1px solid var(--primary-300)', 
                  marginBottom: '16px', 
                  padding: '16px',
                  transition: 'all 0.2s ease'
                }}
              >
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '50%', 
                  background: gradient, 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  flexShrink: 0 
                }}>
                  <IconComponent style={{ color: 'white', fontSize: '1rem' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ 
                    fontWeight: notification.isRead ? 400 : 600, 
                    color: 'var(--secondary-800)', 
                    marginBottom: '4px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}>
                    {notification.title}
                    {!notification.isRead && (
                      <div style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        backgroundColor: 'var(--primary-500)',
                        flexShrink: 0
                      }}></div>
                    )}
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--secondary-500)', marginBottom: '4px' }}>
                    {notification.message}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--secondary-400)' }}>
                    {getTimeAgo(notification.createdAt)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-30 
        ${sidebarCollapsed && !isMobile ? 'w-20' : 'w-86'} 
        lg:relative lg:translate-x-0 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
        transition-all duration-300 ease-in-out
        bg-gradient-to-b from-gray-800 to-gray-700 text-white h-screen overflow-y-auto shadow-2xl border-r border-gray-600
        scrollbar-thin scrollbar-track-white scrollbar-track-opacity-10 scrollbar-thumb-white scrollbar-thumb-opacity-30 hover:scrollbar-thumb-opacity-50
      `}>
        {/* Sidebar Header */}
        <div className="p-4 sm:p-6 lg:p-8 border-b border-gray-600">
          <div className="flex items-center gap-3 sm:gap-4" style={{
            justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
          }}>
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-xl sm:text-2xl text-white flex-shrink-0">
              <FiBookOpen size={20} className="sm:w-6 sm:h-6" />
            </div>
            {!sidebarCollapsed && (
              <div>
                <div className="text-lg sm:text-xl font-bold text-white">
                  MockTest Pro
                </div>
                <div className="text-xs sm:text-sm text-gray-200 mt-0.5">
                  Student Portal
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 py-4 sm:py-6">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => {
                if (isMobile) {
                  setSidebarOpen(false);
                }
              }}
              className={({ isActive }) => 
                `block px-4 sm:px-6 lg:px-8 py-3 sm:py-4 text-gray-300 no-underline transition-all duration-300 ease-in-out border-l-4 border-l-transparent text-sm sm:text-base font-medium relative overflow-hidden hover:bg-gray-600 hover:text-white hover:border-l-gray-400
                ${isActive ? 'bg-gray-600 text-white border-l-gray-400' : ''}`
              }
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: sidebarCollapsed ? '0' : '16px',
                padding: sidebarCollapsed ? '16px 12px' : '16px 32px',
                justifyContent: sidebarCollapsed ? 'center' : 'flex-start'
              }}
              title={sidebarCollapsed ? item.name : ''}
            >
              <span className="text-lg sm:text-xl">{item.icon}</span>
              {!sidebarCollapsed && <span>{item.name}</span>}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white via-opacity-10 to-transparent transform -translate-x-full transition-transform duration-500 ease-in-out group-hover:translate-x-full"></div>
            </NavLink>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 sm:p-6 border-t border-gray-600 bg-gradient-to-t from-gray-800 to-transparent" style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          width: '100%',
          boxSizing: 'border-box',
          maxWidth: '100%',
          overflow: 'hidden'
        }}>
          {/* User Profile - Clickable */}
          <button
            onClick={() => navigate('/student/profile')}
            className="w-full flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4 p-2 sm:p-3 rounded-xl bg-white bg-opacity-10 backdrop-blur-sm border-none cursor-pointer transition-all duration-300 ease-in-out text-white text-left hover:bg-white hover:bg-opacity-20"
            style={{
              justifyContent: sidebarCollapsed ? 'center' : 'flex-start',
              padding: sidebarCollapsed ? '8px' : '12px 16px'
            }}
          >
            <div className="rounded-full bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center text-white font-semibold flex-shrink-0" style={{
              width: sidebarCollapsed ? '24px' : '32px',
              height: sidebarCollapsed ? '24px' : '32px',
              fontSize: sidebarCollapsed ? '12px' : '14px'
            }}>
              {user?.firstName?.charAt(0) || user?.email?.charAt(0) || 'S'}
            </div>
            {!sidebarCollapsed && (
              <div className="flex-1 min-w-0 overflow-hidden">
                <div className="text-xs sm:text-sm font-semibold text-gray-800 truncate">
                  {user?.firstName && user?.lastName ? `${user.firstName} ${user.lastName}` : (user?.email || 'Student User')}
                </div>
                <div className="text-xs text-gray-800 truncate">
                  Student
                </div>
              </div>
            )}
            {!sidebarCollapsed && (
              <div className="text-xs text-gray-300 flex-shrink-0">
                <FiUser size={12} />
              </div>
            )}
          </button>
          
          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="border-none rounded-xl bg-red-500 bg-opacity-20 text-white text-xs sm:text-sm font-semibold cursor-pointer transition-all duration-300 ease-in-out flex items-center justify-center gap-2 mx-auto hover:bg-red-500 hover:bg-opacity-30"
            style={{
              width: sidebarCollapsed ? '32px' : 'auto',
              minWidth: sidebarCollapsed ? '32px' : '120px',
              height: sidebarCollapsed ? '32px' : 'auto',
              padding: sidebarCollapsed ? '8px' : '12px 16px'
            }}
          >
            <FiLogOut size={sidebarCollapsed ? 16 : 14} className="sm:w-4 sm:h-4" />
            {!sidebarCollapsed && 'Logout'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 lg:ml-0 flex flex-col bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <header className="bg-gradient-to-r from-white to-gray-50 border-b-2 border-gray-200 px-3 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-6 lg:py-8 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-4 shadow-md backdrop-blur-sm flex-shrink-0">
          <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 min-w-0 flex-1">
            {/* Mobile Menu Button - Only show on mobile/tablet - same as Admin121.jsx */}
            {isMobile && (
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="flex-shrink-0 w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-white border-2 border-gray-300 flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out text-base sm:text-lg hover:border-green-500 hover:scale-105 hover:bg-gray-50"
              >
                <FiMenu size={16} className="sm:w-[18px] sm:h-[18px]" />
              </button>
            )}

            {/* Desktop Collapse Button - Only show on desktop - same as Admin121.jsx */}
            {!isMobile && (
              <button
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                className="flex-shrink-0 w-10 h-10 rounded-lg bg-white border-2 border-gray-300 flex items-center justify-center cursor-pointer transition-all duration-300 ease-in-out text-lg hover:border-green-500 hover:scale-105 hover:bg-gray-50"
                title={sidebarCollapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
              >
                <svg 
                  width="16" 
                  height="16" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2"
                  className="transition-transform duration-300"
                  style={{ 
                    transform: sidebarCollapsed ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
                </svg>
              </button>
            )}
            
            <div className="min-w-0 flex-1">
              <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-semibold text-gray-900 bg-gradient-to-r from-green-600 to-gray-700 bg-clip-text text-transparent m-0 truncate">
                {getPageTitle()}
              </h1>
              <p className="text-xs sm:text-sm text-gray-600 mt-0.5 sm:mt-1 font-medium">
                Your learning journey continues
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 lg:gap-4 flex-shrink-0">
            {/* Notifications */}
            <button 
              onClick={() => setNotificationsOpen(true)}
              className="hidden sm:flex w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl border-2 border-gray-300 bg-white items-center justify-center cursor-pointer transition-all duration-300 ease-in-out text-base sm:text-lg lg:text-xl relative hover:border-green-500 hover:scale-105"
            >
              <FiBell size={16} className="sm:w-[18px] sm:h-[18px] lg:w-5 lg:h-5" />
              {unreadCount > 0 && (
                <div className="absolute top-0.5 sm:top-1 lg:top-2 right-0.5 sm:right-1 lg:right-2 w-1.5 h-1.5 sm:w-2 sm:h-2 lg:w-3 lg:h-3 rounded-full bg-red-500 border-2 border-white"></div>
              )}
            </button>

            {/* Settings */}
            <button 
              onClick={() => setSettingsOpen(true)}
              className="hidden sm:flex w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl border-2 border-gray-300 bg-white items-center justify-center cursor-pointer transition-all duration-300 ease-in-out text-base sm:text-lg lg:text-xl hover:border-green-500 hover:scale-105"
            >
              <FiSettings size={16} className="sm:w-[18px] sm:h-[18px] lg:w-5 lg:h-5" />
            </button>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 xl:p-10 overflow-y-auto overflow-x-hidden bg-gradient-to-br from-gray-50 to-gray-100 scrollbar-thin scrollbar-track-gray-200 scrollbar-thumb-gray-400 hover:scrollbar-thumb-gray-500">
          <Outlet />
        </main>
      </div>

      {/* Floating Action Button - same pattern as Admin121.jsx */}
      {isMobile && (
        <div className="fixed bottom-6 left-6 z-50 lg:hidden">
          {/* FAB Menu Backdrop */}
          {fabMenuOpen && (
            <div 
              className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-200"
              onClick={() => setFabMenuOpen(false)}
            />
          )}
          {/* FAB Menu Items (iOS style popout) */}
          <div className={`absolute bottom-20 left-0 flex flex-col items-start gap-4 transition-all duration-300 ${fabMenuOpen ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' : 'opacity-0 scale-90 translate-y-4 pointer-events-none'}`}
            style={{ zIndex: 50 }}
          >
            {/* Notifications Button */}
            <button 
              className="flex items-center justify-center w-12 h-12 rounded-full shadow-xl border-2 hover:shadow-2xl transition-all duration-200"
              style={{ 
                fontSize: 18,
                background: 'var(--secondary-50)',
                borderColor: 'var(--secondary-300)'
              }}
              onClick={() => {
                setFabMenuOpen(false);
                // Add notifications functionality here
              }}
            >
              <div className="relative">
                <FiBell size={20} style={{ color: 'var(--secondary-700)' }} />
                <div className="absolute -top-1 -right-1 min-w-[16px] h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center">
                  <span className="text-white text-xs font-bold px-1">3</span>
                </div>
              </div>
            </button>
            {/* Profile Button */}
            <button 
              className="flex items-center justify-center w-12 h-12 rounded-full shadow-xl border-2 hover:shadow-2xl transition-all duration-200"
              style={{ 
                fontSize: 18,
                background: 'var(--secondary-50)',
                borderColor: 'var(--secondary-300)'
              }}
              onClick={() => {
                setFabMenuOpen(false);
                navigate('/student/profile');
              }}
            >
              <FiUser size={20} style={{ color: 'var(--secondary-700)' }} />
            </button>
          </div>
          {/* Main FAB Button */}
          <button 
            className={`flex items-center justify-center w-12 h-12 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 ${fabMenuOpen ? 'rotate-45' : ''}`}
            style={{ 
              fontSize: 22,
              background: fabMenuOpen ? 'var(--danger-500)' : 'var(--primary-600)'
            }}
            onClick={() => setFabMenuOpen(!fabMenuOpen)}
          >
            <svg 
              className="w-5 h-5 text-white transition-transform duration-300" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </button>
        </div>
      )}

      {/* Custom Scrollbar Styles */}
      <style jsx>{`
        .scrollbar-thin::-webkit-scrollbar {
          width: 6px;
        }
        .scrollbar-track-white::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.1);
        }
        .scrollbar-thumb-white::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
        }
        .scrollbar-thumb-opacity-30::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
        }
        .scrollbar-thumb-opacity-50:hover::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.5);
        }
        .scrollbar-track-gray-200::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.05);
          border-radius: 4px;
        }
        .scrollbar-thumb-gray-400::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 4px;
        }
        .scrollbar-thumb-gray-500:hover::-webkit-scrollbar-thumb {
          background: rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </div>
  );
};

export default StudentLayout; 