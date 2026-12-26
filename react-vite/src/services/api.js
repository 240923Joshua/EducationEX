import axios from 'axios';

const BASE_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 15000,
});

// Request interceptor: inject JWT
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('edusphere_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
}, (error) => Promise.reject(error));

// Response interceptor: handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('edusphere_user');
      localStorage.removeItem('edusphere_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ---- Auth ----
export const authAPI = {
  login:          (data)  => api.post('/auth/login', data),
  register:       (data)  => api.post('/auth/register', data),
  logout:         ()      => api.post('/auth/logout'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword:  (data)  => api.post('/auth/reset-password', data),
  verifyEmail:    (code)  => api.post('/auth/verify-email', { code }),
  getMe:          ()      => api.get('/auth/me'),
};

// ---- Students ----
export const studentAPI = {
  getAll:        ()         => api.get('/students'),
  getById:       (id)       => api.get(`/students/${id}`),
  updateProfile: (id, data) => api.put(`/students/${id}`, data),
  getMarks:      (id)       => api.get(`/students/${id}/marks`),
  getAttendance: (id)       => api.get(`/students/${id}/attendance`),
  getReports:    (id)       => api.get(`/students/${id}/reports`),
};

// ---- Teachers ----
export const teacherAPI = {
  getAll:         ()          => api.get('/teachers'),
  getById:        (id)        => api.get(`/teachers/${id}`),
  assignMarks:    (data)      => api.post('/marks', data),
  markAttendance: (data)      => api.post('/attendance', data),
  createReport:   (data)      => api.post('/reports', data),
  updateReport:   (id, data)  => api.put(`/reports/${id}`, data),
};

// ---- Admin ----
export const adminAPI = {
  createTeacher:  (data)  => api.post('/admin/teachers', data),
  disableUser:    (id)    => api.put(`/admin/users/${id}/disable`),
  enableUser:     (id)    => api.put(`/admin/users/${id}/enable`),
  deleteUser:     (id)    => api.delete(`/admin/users/${id}`),
  getSystemStats: ()      => api.get('/admin/stats'),
  getLogs:        (p)     => api.get('/admin/logs', { params: p }),
  getSettings:    ()      => api.get('/admin/settings'),
  updateSettings: (data)  => api.put('/admin/settings', data),
};

// ---- Quizzes ----
export const quizAPI = {
  getAll:       ()            => api.get('/quizzes'),
  getById:      (id)          => api.get(`/quizzes/${id}`),
  create:       (data)        => api.post('/quizzes', data),
  update:       (id, data)    => api.put(`/quizzes/${id}`, data),
  submitAttempt:(data)        => api.post('/quiz-attempts', data),
  getAttempts:  (studentId)   => api.get(`/quiz-attempts?studentId=${studentId}`),
  getLeaderboard:(quizId)     => api.get(`/quizzes/${quizId}/leaderboard`),
};

// ---- Aptitude Puzzles ----
export const puzzleAPI = {
  getAll:       ()     => api.get('/puzzles'),
  getById:      (id)   => api.get(`/puzzles/${id}`),
  submitAnswer: (data) => api.post('/puzzle-attempts', data),
};

// ---- Events ----
export const eventAPI = {
  getAll:       ()    => api.get('/events'),
  getById:      (id)  => api.get(`/events/${id}`),
  register:     (id)  => api.post(`/events/${id}/register`),
};

// ---- Notifications ----
export const notificationAPI = {
  getAll:   ()     => api.get('/notifications'),
  markRead: (id)   => api.put(`/notifications/${id}/read`),
  markAllRead: ()  => api.put('/notifications/read-all'),
};

// ---- AI ----
export const aiAPI = {
  chat:              (messages) => api.post('/ai/chat', { messages }),
  generateQuiz:      (topic, count) => api.post('/ai/generate-quiz', { topic, count }),
  generateRemarks:   (studentData)  => api.post('/ai/generate-remarks', { studentData }),
  getRecommendations:(performance)  => api.post('/ai/recommendations', { performance }),
};

// ---- Files ----
export const fileAPI = {
  upload:   (formData)  => api.post('/files/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  download: (fileId)    => api.get(`/files/${fileId}`, { responseType: 'blob' }),
  delete:   (fileId)    => api.delete(`/files/${fileId}`),
};

export default api;
