import React, { useState, useRef, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Sun, Moon, LogOut, User, Settings, ChevronDown, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataStore';
import Avatar from '../ui/Avatar';

const PAGE_TITLES = {
  '/student/dashboard': 'Dashboard',
  '/student/quizzes': 'Quizzes',
  '/student/puzzles': 'Aptitude Puzzles',
  '/student/marks': 'My Marks',
  '/student/reports': 'Reports',
  '/student/timetable': 'Timetable',
  '/student/events': 'Events',
  '/student/ai-tutor': 'AI Tutor',
  '/student/notifications': 'Notifications',
  '/student/profile': 'My Profile',
  '/teacher/dashboard': 'Teacher Dashboard',
  '/teacher/students': 'Student Management',
  '/teacher/quiz-builder': 'Quiz Builder',
  '/teacher/gradebook': 'Gradebook',
  '/teacher/attendance': 'Attendance',
  '/teacher/reports': 'Report Maker',
  '/teacher/timetable': 'Timetable',
  '/teacher/events': 'Events',
  '/teacher/ai-assistant': 'AI Assistant',
  '/teacher/profile': 'My Profile',
  '/admin/dashboard': 'Admin Dashboard',
  '/admin/users': 'User Management',
  '/admin/logs': 'System Logs',
  '/admin/settings': 'System Settings',
  '/admin/security': 'Security',
};

export default function Topbar({ onMenuToggle }) {
  const { user, logout, role } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { notifications, markNotifRead, markAllNotifsRead } = useData();
  const navigate = useNavigate();
  const location = useLocation();

  const [showNotifs, setShowNotifs] = useState(false);
  const [showUser, setShowUser] = useState(false);
  const notifsRef = useRef(null);
  const userRef = useRef(null);

  const pageTitle = PAGE_TITLES[location.pathname] || 'EducationEX';
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handler = (e) => {
      if (notifsRef.current && !notifsRef.current.contains(e.target)) setShowNotifs(false);
      if (userRef.current && !userRef.current.contains(e.target)) setShowUser(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleLogout = () => { logout(); navigate('/login'); };
  const profilePath = `/${role}/profile`;

  const iconBtn = {
    padding: '0.5rem',
    borderRadius: '0.75rem',
    color: 'var(--text-muted)',
    background: 'transparent',
    border: 'none',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
  };

  return (
    <header
      className="h-14 border-b flex items-center px-6 gap-4 sticky top-0 z-30"
      style={{
        background: 'var(--topbar-bg)',
        borderColor: 'var(--border-color)',
      }}
    >
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        style={{ ...iconBtn }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        className="lg:hidden"
      >
        <Menu size={20} />
      </button>

      {/* Page Title */}
      <h1 className="text-base font-semibold flex-1" style={{ color: 'var(--text-primary)' }}>
        {pageTitle}
      </h1>

      {/* Right side controls */}
      <div className="flex items-center gap-1">

        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={iconBtn}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-card)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
        >
          {isDark
            ? <Sun size={18} />
            : <Moon size={18} />
          }
        </button>

        {/* Notifications */}
        <div className="relative" ref={notifsRef}>
          <button
            onClick={() => { setShowNotifs(p => !p); setShowUser(false); }}
            style={{ ...iconBtn, position: 'relative' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.background = 'var(--bg-card)'; }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full"
                style={{ outline: '2px solid var(--bg-primary)' }}
              />
            )}
          </button>

          <AnimatePresence>
            {showNotifs && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 rounded-2xl shadow-2xl overflow-hidden"
                style={{
                  background: 'var(--bg-surface)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <div className="px-4 py-3 flex items-center justify-between" style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Notifications</p>
                  {unreadCount > 0 && (
                    <div className="flex items-center gap-2">
                      <span className="text-xs bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded-full">{unreadCount} new</span>
                      <button
                        onClick={() => markAllNotifsRead()}
                        className="text-xs text-primary-400 hover:text-primary-300 transition-colors"
                      >
                        Mark all read
                      </button>
                    </div>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {notifications.slice(0, 8).map(n => (
                    <div
                      key={n.id}
                      onClick={() => markNotifRead(n.id)}
                      className="px-4 py-3 cursor-pointer transition-colors"
                      style={{
                        borderBottom: '1px solid var(--border-color)',
                        background: !n.read ? 'rgba(99,102,241,0.05)' : 'transparent',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
                      onMouseLeave={e => e.currentTarget.style.background = !n.read ? 'rgba(99,102,241,0.05)' : 'transparent'}
                    >
                      <div className="flex gap-3">
                        {!n.read && <span className="w-2 h-2 bg-primary-400 rounded-full mt-1.5 shrink-0" />}
                        <div className={!n.read ? '' : 'pl-5'}>
                          <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{n.title}</p>
                          <p className="text-xs mt-0.5 line-clamp-2" style={{ color: 'var(--text-muted)' }}>{n.message}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                  {notifications.length === 0 && (
                    <p className="text-center py-8 text-sm" style={{ color: 'var(--text-muted)' }}>No notifications</p>
                  )}
                </div>
                <button
                  onClick={() => { navigate(`/${role}/notifications`); setShowNotifs(false); }}
                  className="w-full py-3 text-xs text-primary-400 hover:text-primary-300 font-medium text-center transition-colors"
                  style={{ borderTop: '1px solid var(--border-color)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                >
                  View all notifications →
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User dropdown */}
        <div className="relative" ref={userRef}>
          <button
            onClick={() => { setShowUser(p => !p); setShowNotifs(false); }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl transition-all"
            style={{ background: 'transparent' }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <Avatar name={user?.name || ''} size="sm" />
            <span className="text-sm font-medium hidden md:block" style={{ color: 'var(--text-primary)' }}>
              {user?.name?.split(' ')[0]}
            </span>
            <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
          </button>

          <AnimatePresence>
            {showUser && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8, scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-52 rounded-2xl shadow-2xl overflow-hidden"
                style={{ background: 'var(--bg-surface)', border: '1px solid var(--border-color)' }}
              >
                <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
                  <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{user?.email}</p>
                </div>
                {[
                  { label: 'My Profile', icon: User, action: () => { navigate(profilePath); setShowUser(false); } },
                  { label: 'Settings', icon: Settings, action: () => { navigate(profilePath); setShowUser(false); } },
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={item.action}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm transition-colors text-left"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = 'var(--text-primary)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-secondary)'; }}
                  >
                    <item.icon size={15} /> {item.label}
                  </button>
                ))}
                <div style={{ borderTop: '1px solid var(--border-color)' }}>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-rose-400 transition-colors"
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.08)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
