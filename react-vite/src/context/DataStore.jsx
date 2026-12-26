/**
 * DataStore — localStorage-backed "database" for EducationEX.
 * All data is persisted to localStorage so user actions survive refresh.
 * This replaces API calls since there is no running backend.
 */
import React, { createContext, useContext, useState, useCallback } from 'react';
import {
  STUDENTS as INIT_STUDENTS,
  TEACHERS as INIT_TEACHERS,
  QUIZZES as INIT_QUIZZES,
  QUIZ_ATTEMPTS as INIT_ATTEMPTS,
  ASSIGNMENTS as INIT_ASSIGNMENTS,
  REPORTS as INIT_REPORTS,
  EVENTS as INIT_EVENTS,
  NOTIFICATIONS as INIT_NOTIFICATIONS,
  MARKS as INIT_MARKS,
  ATTENDANCE as INIT_ATTENDANCE,
} from '../services/mockData';

const KEY = (k) => `educationex_${k}`;

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(KEY(key));
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(KEY(key), JSON.stringify(value));
  } catch {}
}

const DataContext = createContext(null);

export function DataProvider({ children }) {
  // ─── State ────────────────────────────────────────────────────────────────
  const [students, setStudents_]      = useState(() => load('students',      INIT_STUDENTS));
  const [teachers, setTeachers_]      = useState(() => load('teachers',      INIT_TEACHERS));
  const [quizzes, setQuizzes_]        = useState(() => load('quizzes',       INIT_QUIZZES));
  const [attempts, setAttempts_]      = useState(() => load('attempts',      INIT_ATTEMPTS));
  const [assignments, setAssignments_]= useState(() => load('assignments',   INIT_ASSIGNMENTS));
  const [reports, setReports_]        = useState(() => load('reports',       INIT_REPORTS));
  const [events, setEvents_]          = useState(() => load('events',        INIT_EVENTS));
  const [notifications, setNotifs_]   = useState(() => load('notifications', INIT_NOTIFICATIONS));
  const [marks, setMarks_]            = useState(() => load('marks',         INIT_MARKS));
  const [attendance, setAttendance_]  = useState(() => load('attendance',    INIT_ATTENDANCE));

  // ─── Setters with persistence ────────────────────────────────────────────
  const setStudents    = (v) => { const n = typeof v === 'function' ? v(students)    : v; setStudents_(n);    save('students',      n); };
  const setTeachers    = (v) => { const n = typeof v === 'function' ? v(teachers)    : v; setTeachers_(n);    save('teachers',      n); };
  const setQuizzes     = (v) => { const n = typeof v === 'function' ? v(quizzes)     : v; setQuizzes_(n);     save('quizzes',       n); };
  const setAttempts    = (v) => { const n = typeof v === 'function' ? v(attempts)    : v; setAttempts_(n);    save('attempts',      n); };
  const setAssignments = (v) => { const n = typeof v === 'function' ? v(assignments) : v; setAssignments_(n); save('assignments',   n); };
  const setReports     = (v) => { const n = typeof v === 'function' ? v(reports)     : v; setReports_(n);     save('reports',       n); };
  const setEvents      = (v) => { const n = typeof v === 'function' ? v(events)      : v; setEvents_(n);      save('events',        n); };
  const setNotifs      = (v) => { const n = typeof v === 'function' ? v(notifications) : v; setNotifs_(n);    save('notifications', n); };
  const setMarks       = (v) => { const n = typeof v === 'function' ? v(marks)       : v; setMarks_(n);       save('marks',         n); };
  const setAttendance  = (v) => { const n = typeof v === 'function' ? v(attendance)  : v; setAttendance_(n);  save('attendance',    n); };

  // ─── Student CRUD ─────────────────────────────────────────────────────────
  const addStudent = useCallback((data) => {
    const newS = {
      id: `s${Date.now()}`,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      attendance: 85,
      gpa: 0,
      rank: 999,
      ...data,
    };
    setStudents(prev => [...prev, newS]);
    return newS;
  }, [students]);

  const updateStudent = useCallback((id, data) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  }, []);

  const removeStudent = useCallback((id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  }, []);

  // ─── Teacher CRUD ─────────────────────────────────────────────────────────
  const addTeacher = useCallback((data) => {
    const newT = {
      id: `t${Date.now()}`,
      status: 'active',
      joinedDate: new Date().toISOString().split('T')[0],
      subjects: [],
      ...data,
    };
    setTeachers(prev => [...prev, newT]);
    return newT;
  }, [teachers]);

  const removeTeacher = useCallback((id) => {
    setTeachers(prev => prev.filter(t => t.id !== id));
  }, []);

  // ─── Quiz CRUD ────────────────────────────────────────────────────────────
  const addQuiz = useCallback((data) => {
    const newQ = {
      id: `q${Date.now()}`,
      status: 'available',
      scheduledDate: new Date().toISOString().split('T')[0],
      ...data,
    };
    setQuizzes(prev => [...prev, newQ]);
    return newQ;
  }, [quizzes]);

  const submitQuizAttempt = useCallback((attemptData) => {
    const newA = {
      id: `a${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      ...attemptData,
    };
    setAttempts(prev => {
      // Replace existing attempt for same quiz+student, or add new
      const exists = prev.findIndex(a => a.quizId === newA.quizId && a.studentId === newA.studentId);
      if (exists >= 0) {
        const updated = [...prev];
        updated[exists] = newA;
        return updated;
      }
      return [...prev, newA];
    });
    return newA;
  }, [attempts]);

  // ─── Assignment CRUD ──────────────────────────────────────────────────────
  const addAssignment = useCallback((data) => {
    const newA = {
      id: `as${Date.now()}`,
      submitted: false,
      score: null,
      status: 'pending',
      ...data,
    };
    setAssignments(prev => [...prev, newA]);
    return newA;
  }, [assignments]);

  const submitAssignment = useCallback((id, fileInfo) => {
    setAssignments(prev => prev.map(a =>
      a.id === id ? { ...a, submitted: true, status: 'submitted', submittedAt: new Date().toISOString(), file: fileInfo } : a
    ));
  }, []);

  const gradeAssignment = useCallback((id, score) => {
    setAssignments(prev => prev.map(a =>
      a.id === id ? { ...a, score, status: 'graded' } : a
    ));
  }, []);

  // ─── Report CRUD ──────────────────────────────────────────────────────────
  const addReport = useCallback((data) => {
    const newR = {
      id: `r${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      status: 'published',
      ...data,
    };
    setReports(prev => [...prev, newR]);
    return newR;
  }, [reports]);

  // ─── Event CRUD ───────────────────────────────────────────────────────────
  const toggleEventRegistration = useCallback((id) => {
    setEvents(prev => prev.map(e =>
      e.id === id ? {
        ...e,
        registered: !e.registered,
        participants: e.registered ? e.participants - 1 : e.participants + 1,
      } : e
    ));
  }, [events]);

  // ─── Notifications ────────────────────────────────────────────────────────
  const markNotifRead = useCallback((id) => {
    setNotifs(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, [notifications]);

  const markAllNotifsRead = useCallback(() => {
    setNotifs(prev => prev.map(n => ({ ...n, read: true })));
  }, [notifications]);

  const addNotification = useCallback((data) => {
    const n = {
      id: `n${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
      ...data,
    };
    setNotifs(prev => [n, ...prev]);
    return n;
  }, [notifications]);

  // ─── Marks ────────────────────────────────────────────────────────────────
  const updateMarks = useCallback((studentId, subjectData) => {
    setMarks(prev => {
      const studentMarks = prev[studentId] || [];
      const idx = studentMarks.findIndex(m => m.subjectId === subjectData.subjectId);
      let updated;
      if (idx >= 0) {
        updated = [...studentMarks];
        updated[idx] = { ...updated[idx], ...subjectData };
      } else {
        updated = [...studentMarks, subjectData];
      }
      return { ...prev, [studentId]: updated };
    });
  }, [marks]);

  // ─── Reset to defaults ────────────────────────────────────────────────────
  const resetAllData = useCallback(() => {
    setStudents(INIT_STUDENTS);
    setTeachers(INIT_TEACHERS);
    setQuizzes(INIT_QUIZZES);
    setAttempts(INIT_ATTEMPTS);
    setAssignments(INIT_ASSIGNMENTS);
    setReports(INIT_REPORTS);
    setEvents(INIT_EVENTS);
    setNotifs(INIT_NOTIFICATIONS);
    setMarks(INIT_MARKS);
    setAttendance(INIT_ATTENDANCE);
  }, []);

  return (
    <DataContext.Provider value={{
      // State
      students, teachers, quizzes, attempts, assignments, reports,
      events, notifications, marks, attendance,
      // Student
      addStudent, updateStudent, removeStudent,
      // Teacher
      addTeacher, removeTeacher,
      // Quiz
      addQuiz, submitQuizAttempt,
      // Assignment
      addAssignment, submitAssignment, gradeAssignment,
      // Report
      addReport,
      // Events
      toggleEventRegistration,
      // Notifications
      markNotifRead, markAllNotifsRead, addNotification,
      // Marks
      updateMarks,
      // Reset
      resetAllData,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}
