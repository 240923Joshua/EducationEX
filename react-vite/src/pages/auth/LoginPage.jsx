import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, GraduationCap, Sun, Moon } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useNotification } from '../../context/NotificationContext';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ROLES = [
  { id: 'student', label: 'Student', scope: 'Courses, quizzes, marks, timetable, reports' },
  { id: 'teacher', label: 'Teacher', scope: 'Students, quiz builder, gradebook, attendance' },
  { id: 'admin',   label: 'Admin',   scope: 'User directory, audit logs, security, settings' },
];

const DEMO_CREDS = {
  student: { email: 'arjun@student.edu',   password: 'demo123' },
  teacher: { email: 'priya@teacher.edu',   password: 'demo123' },
  admin:   { email: 'admin@edusphere.edu', password: 'demo123' },
};

export default function LoginPage() {
  const [role, setRole]         = useState('student');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const { login } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const { notify } = useNotification();
  const navigate = useNavigate();

  const DASHBOARDS = { student: '/student/dashboard', teacher: '/teacher/dashboard', admin: '/admin/dashboard' };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(email, password);
      notify.success('Signed in', `Logged in as ${user.name}`);
      navigate(DASHBOARDS[user.role]);
    } catch {
      notify.error('Sign in failed', 'Invalid email or password.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = () => {
    const creds = DEMO_CREDS[role];
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-12" style={{ background: 'var(--bg-primary)' }}>
      {/* LEFT EDITORIAL COLUMN (5 cols) */}
      <aside
        className="hidden lg:flex lg:col-span-5 flex-col justify-between p-12 border-r"
        style={{ background: 'var(--bg-surface)', borderColor: 'var(--border-color)' }}
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-[4px] bg-primary-500 flex items-center justify-center">
            <GraduationCap size={18} className="text-white" />
          </div>
          <span className="font-display font-bold text-xl" style={{ color: 'var(--text-primary)' }}>
            EducationEX
          </span>
        </div>

        <div className="space-y-8 max-w-md">
          <div className="space-y-3">
            <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
              Academic Portal
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.15]" style={{ color: 'var(--text-primary)' }}>
              Coursework, assessments, and records in one ledger.
            </h1>
          </div>

          <div className="border-t" style={{ borderColor: 'var(--border-color)' }}>
            {ROLES.map((r) => (
              <div
                key={r.id}
                className="py-3.5 border-b flex items-baseline justify-between gap-4"
                style={{ borderColor: 'var(--border-color)' }}
              >
                <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{r.label}</span>
                <span className="text-xs text-right" style={{ color: 'var(--text-muted)' }}>{r.scope}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="font-mono text-xs" style={{ color: 'var(--text-faint)' }}>
          EducationEX · Academic Management System
        </p>
      </aside>

      {/* RIGHT SIGN-IN COLUMN (7 cols) */}
      <main className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-12">
        <div className="flex items-center justify-between">
          <div className="lg:hidden flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-[4px] bg-primary-500 flex items-center justify-center">
              <GraduationCap size={16} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg" style={{ color: 'var(--text-primary)' }}>
              EducationEX
            </span>
          </div>
          <button
            onClick={toggleTheme}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="ml-auto p-2 rounded-[4px] border transition-colors"
            style={{
              background: 'var(--bg-surface)',
              borderColor: 'var(--border-color)',
              color: 'var(--text-secondary)',
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        <div className="w-full max-w-md mx-auto my-auto py-8 space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Sign in
            </h2>
          </div>

          {/* Role selector */}
          <div
            className="grid grid-cols-3 p-1 rounded-[4px] border"
            style={{ background: 'var(--bg-subtle)', borderColor: 'var(--border-color)' }}
          >
            {ROLES.map(r => (
              <button
                key={r.id}
                type="button"
                onClick={() => { setRole(r.id); setEmail(''); setPassword(''); }}
                className={`py-2 text-sm font-semibold rounded-[3px] transition-colors ${
                  role === r.id ? 'bg-primary-500 text-white' : ''
                }`}
                style={{ color: role === r.id ? '#ffffff' : 'var(--text-secondary)' }}
              >
                {r.label}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              name="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@example.edu"
              icon={Mail}
              required
            />
            <div className="space-y-1.5">
              <label className="block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                Password <span className="text-rose-600">*</span>
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
                <input
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="input-field pl-9 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(p => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="rounded-[2px]" />
                <span style={{ color: 'var(--text-secondary)' }}>Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-primary-500 hover:text-primary-600 font-medium">
                Forgot password?
              </Link>
            </div>

            <Button type="submit" variant="primary" size="lg" isLoading={loading} className="w-full">
              Sign In to {role.charAt(0).toUpperCase() + role.slice(1)} Portal
            </Button>
          </form>

          {/* Demo credentials */}
          <div
            className="rounded-[4px] p-3.5 border space-y-2"
            style={{ borderColor: 'var(--border-color)', background: 'var(--bg-surface)' }}
          >
            <p className="font-mono text-[11px] uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              Demo Credentials
            </p>
            <button
              type="button"
              onClick={fillDemo}
              className="w-full text-left flex items-center justify-between px-3 py-2 rounded-[4px] border transition-colors"
              style={{ borderColor: 'var(--border-color)', background: 'var(--bg-subtle)' }}
            >
              <div>
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {role.charAt(0).toUpperCase() + role.slice(1)} Demo
                </p>
                <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{DEMO_CREDS[role].email}</p>
              </div>
              <span className="text-xs text-primary-500 font-semibold">Fill →</span>
            </button>
          </div>

          {role === 'student' && (
            <p className="text-center text-sm" style={{ color: 'var(--text-muted)' }}>
              New student?{' '}
              <Link to="/register" className="text-primary-500 hover:text-primary-600 font-medium">
                Create an account
              </Link>
            </p>
          )}
        </div>

        <div />
      </main>
    </div>
  );
}
