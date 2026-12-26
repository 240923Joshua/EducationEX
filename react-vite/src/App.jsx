import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { NotificationProvider } from './context/NotificationContext';
import { DataProvider } from './context/DataStore';
import ProtectedRoute from './components/layout/ProtectedRoute';

// Auth Pages
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import EmailVerificationPage from './pages/auth/EmailVerificationPage';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import QuizzesPage from './pages/student/QuizzesPage';
import QuizRunner from './pages/student/QuizRunner';
import PuzzlesPage from './pages/student/PuzzlesPage';
import MarksPage from './pages/student/MarksPage';
import ReportsPage from './pages/student/ReportsPage';
import TimetablePage from './pages/student/TimetablePage';
import EventsPage from './pages/student/EventsPage';
import AITutorPage from './pages/student/AITutorPage';
import NotificationsPage from './pages/student/NotificationsPage';
import StudentProfilePage from './pages/student/StudentProfilePage';

// Teacher Pages
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import StudentManagementPage from './pages/teacher/StudentManagementPage';
import QuizBuilderPage from './pages/teacher/QuizBuilderPage';
import GradebookPage from './pages/teacher/GradebookPage';
import AttendancePage from './pages/teacher/AttendancePage';
import ReportMakerPage from './pages/teacher/ReportMakerPage';
import TeacherTimetablePage from './pages/teacher/TeacherTimetablePage';
import TeacherEventsPage from './pages/teacher/TeacherEventsPage';
import AIAssistantPage from './pages/teacher/AIAssistantPage';
import TeacherProfilePage from './pages/teacher/TeacherProfilePage';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import UserManagementPage from './pages/admin/UserManagementPage';
import SystemLogsPage from './pages/admin/SystemLogsPage';
import SystemSettingsPage from './pages/admin/SystemSettingsPage';
import SecurityPage from './pages/admin/SecurityPage';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <NotificationProvider>
            <BrowserRouter>
            <Routes>
              {/* Public & Auth Routes */}
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="/verify-email" element={<EmailVerificationPage />} />

              {/* Student Routes */}
              <Route path="/student/dashboard" element={<ProtectedRoute allowedRoles={['student']}><StudentDashboard /></ProtectedRoute>} />
              <Route path="/student/quizzes" element={<ProtectedRoute allowedRoles={['student']}><QuizzesPage /></ProtectedRoute>} />
              <Route path="/student/quizzes/:id" element={<ProtectedRoute allowedRoles={['student']}><QuizRunner /></ProtectedRoute>} />
              <Route path="/student/puzzles" element={<ProtectedRoute allowedRoles={['student']}><PuzzlesPage /></ProtectedRoute>} />
              <Route path="/student/marks" element={<ProtectedRoute allowedRoles={['student']}><MarksPage /></ProtectedRoute>} />
              <Route path="/student/reports" element={<ProtectedRoute allowedRoles={['student']}><ReportsPage /></ProtectedRoute>} />
              <Route path="/student/timetable" element={<ProtectedRoute allowedRoles={['student']}><TimetablePage /></ProtectedRoute>} />
              <Route path="/student/events" element={<ProtectedRoute allowedRoles={['student']}><EventsPage /></ProtectedRoute>} />
              <Route path="/student/ai-tutor" element={<ProtectedRoute allowedRoles={['student']}><AITutorPage /></ProtectedRoute>} />
              <Route path="/student/notifications" element={<ProtectedRoute allowedRoles={['student']}><NotificationsPage /></ProtectedRoute>} />
              <Route path="/student/profile" element={<ProtectedRoute allowedRoles={['student']}><StudentProfilePage /></ProtectedRoute>} />

              {/* Teacher Routes */}
              <Route path="/teacher/dashboard" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherDashboard /></ProtectedRoute>} />
              <Route path="/teacher/students" element={<ProtectedRoute allowedRoles={['teacher']}><StudentManagementPage /></ProtectedRoute>} />
              <Route path="/teacher/quiz-builder" element={<ProtectedRoute allowedRoles={['teacher']}><QuizBuilderPage /></ProtectedRoute>} />
              <Route path="/teacher/gradebook" element={<ProtectedRoute allowedRoles={['teacher']}><GradebookPage /></ProtectedRoute>} />
              <Route path="/teacher/attendance" element={<ProtectedRoute allowedRoles={['teacher']}><AttendancePage /></ProtectedRoute>} />
              <Route path="/teacher/reports" element={<ProtectedRoute allowedRoles={['teacher']}><ReportMakerPage /></ProtectedRoute>} />
              <Route path="/teacher/timetable" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherTimetablePage /></ProtectedRoute>} />
              <Route path="/teacher/events" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherEventsPage /></ProtectedRoute>} />
              <Route path="/teacher/ai-assistant" element={<ProtectedRoute allowedRoles={['teacher']}><AIAssistantPage /></ProtectedRoute>} />
              <Route path="/teacher/profile" element={<ProtectedRoute allowedRoles={['teacher']}><TeacherProfilePage /></ProtectedRoute>} />

              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={<ProtectedRoute allowedRoles={['admin']}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute allowedRoles={['admin']}><UserManagementPage /></ProtectedRoute>} />
              <Route path="/admin/logs" element={<ProtectedRoute allowedRoles={['admin']}><SystemLogsPage /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={['admin']}><SystemSettingsPage /></ProtectedRoute>} />
              <Route path="/admin/security" element={<ProtectedRoute allowedRoles={['admin']}><SecurityPage /></ProtectedRoute>} />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/login" replace />} />
            </Routes>
            </BrowserRouter>
          </NotificationProvider>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
