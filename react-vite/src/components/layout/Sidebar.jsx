import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BookOpen, Brain, Trophy, FileText, Calendar, Zap, Settings,
  Users, ClipboardList, BarChart3, ShieldCheck, HardDrive, LogOut, ChevronLeft,
  GraduationCap, Puzzle, Star, Bell, Activity, PenTool, CheckSquare, Megaphone,
  Database, Lock, Cpu
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';

const NAV = {
  student: [
    { label: 'Dashboard',    to: '/student/dashboard',     icon: LayoutDashboard },
    { label: 'Quizzes',      to: '/student/quizzes',       icon: Brain,     badge: '3' },
    { label: 'Puzzles',      to: '/student/puzzles',       icon: Puzzle },
    { label: 'My Marks',     to: '/student/marks',         icon: BarChart3 },
    { label: 'Reports',      to: '/student/reports',       icon: FileText },
    { label: 'Timetable',    to: '/student/timetable',     icon: Calendar },
    { label: 'Events',       to: '/student/events',        icon: Star,      badge: '2' },
    { label: 'AI Tutor',     to: '/student/ai-tutor',      icon: Cpu },
    { label: 'Notifications',to: '/student/notifications', icon: Bell,      badge: '5' },
    { label: 'Profile',      to: '/student/profile',       icon: GraduationCap },
  ],
  teacher: [
    { label: 'Dashboard',    to: '/teacher/dashboard',     icon: LayoutDashboard },
    { label: 'Students',     to: '/teacher/students',      icon: Users },
    { label: 'Quiz Builder', to: '/teacher/quiz-builder',  icon: Brain },
    { label: 'Gradebook',    to: '/teacher/gradebook',     icon: ClipboardList },
    { label: 'Attendance',   to: '/teacher/attendance',    icon: CheckSquare },
    { label: 'Reports',      to: '/teacher/reports',       icon: FileText,  badge: '8' },
    { label: 'Timetable',    to: '/teacher/timetable',     icon: Calendar },
    { label: 'Events',       to: '/teacher/events',        icon: Megaphone },
    { label: 'AI Assistant', to: '/teacher/ai-assistant',  icon: Cpu },
    { label: 'Profile',      to: '/teacher/profile',       icon: PenTool },
  ],
  admin: [
    { label: 'Dashboard',    to: '/admin/dashboard',       icon: LayoutDashboard },
    { label: 'Users',        to: '/admin/users',           icon: Users },
    { label: 'System Logs',  to: '/admin/logs',            icon: Activity },
    { label: 'Security',     to: '/admin/security',        icon: Lock },
    { label: 'Settings',     to: '/admin/settings',        icon: Settings },
  ],
};

const ROLE_COLORS = { student: 'success', teacher: 'primary', admin: 'warning' };
const ROLE_LABELS = { student: 'Student', teacher: 'Teacher', admin: 'Administrator' };

export default function Sidebar({ collapsed, onToggle }) {
  const { user, role, logout } = useAuth();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };
  const navItems = NAV[role] || [];

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      style={{ background: 'var(--sidebar-bg)', borderColor: 'var(--border-color)' }}
      className="h-screen border-r flex flex-col fixed left-0 top-0 z-40 overflow-hidden"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-14 shrink-0" style={{ borderBottom: '1px solid var(--border-color)' }}>
        <div className="w-7 h-7 rounded-[4px] bg-primary-500 flex items-center justify-center shrink-0">
          <GraduationCap size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              <p className="font-display font-bold text-base leading-tight" style={{ color: 'var(--text-primary)' }}>EducationEX</p>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={onToggle}
          className="ml-auto p-1 rounded-lg transition-colors shrink-0"
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => e.currentTarget.style.color = 'var(--text-primary)'}
          onMouseLeave={e => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <motion.div animate={{ rotate: collapsed ? 180 : 0 }} transition={{ duration: 0.25 }}>
            <ChevronLeft size={16} />
          </motion.div>
        </button>
      </div>

      {/* User Info */}
      <div
        className={`px-3 py-4 shrink-0 ${collapsed ? 'flex justify-center' : ''}`}
        style={{ borderBottom: '1px solid var(--border-color)' }}
      >
        {collapsed ? (
          <Avatar name={user?.name || ''} size="sm" status="online" />
        ) : (
          <div className="flex items-center gap-3">
            <Avatar name={user?.name || ''} size="md" status="online" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{user?.name}</p>
              <Badge variant={ROLE_COLORS[role]} size="sm">{ROLE_LABELS[role]}</Badge>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={`${item.to}-${item.label}`}
              to={item.to}
              title={collapsed ? item.label : undefined}
              className={({ isActive }) =>
                `sidebar-item ${isActive ? 'sidebar-item-active' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon size={18}
                    className="shrink-0"
                    style={{ color: isActive ? 'var(--tw-text-opacity, 1)' : 'var(--text-muted)' }}
                  />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex-1 truncate"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {!collapsed && item.badge && (
                    <span className="text-[10px] bg-primary-500/30 text-primary-400 px-1.5 py-0.5 rounded-full font-bold">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-3 shrink-0" style={{ borderTop: '1px solid var(--border-color)' }}>
        <button
          onClick={handleLogout}
          title={collapsed ? 'Logout' : undefined}
          className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all w-full ${collapsed ? 'justify-center' : ''}`}
          style={{ color: 'var(--text-muted)' }}
          onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = 'rgba(239,68,68,0.08)'; }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.background = 'transparent'; }}
        >
          <LogOut size={18} className="shrink-0" />
          <AnimatePresence>
            {!collapsed && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Logout
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
