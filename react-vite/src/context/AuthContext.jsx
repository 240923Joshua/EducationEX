import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AuthContext = createContext(null);

const MOCK_USERS = [
  {
    id: 's1', name: 'Arjun Sharma', email: 'arjun@student.edu', password: 'demo123',
    role: 'student', avatar: 'AS', department: 'Computer Science', semester: 4,
    rollNo: 'CS2021001', phone: '9876543210', attendance: 87.5, gpa: 8.4,
    joinedDate: '2021-08-01', bio: 'Passionate about algorithms and machine learning.'
  },
  {
    id: 't1', name: 'Dr. Priya Nair', email: 'priya@teacher.edu', password: 'demo123',
    role: 'teacher', avatar: 'PN', department: 'Computer Science',
    subjects: ['Data Structures', 'Algorithms', 'DBMS'], phone: '9876543211',
    joinedDate: '2019-06-15', qualification: 'Ph.D Computer Science'
  },
  {
    id: 'a1', name: 'Admin User', email: 'admin@edusphere.edu', password: 'demo123',
    role: 'admin', avatar: 'AU', phone: '9876543212', joinedDate: '2018-01-01'
  },
];

const initialState = {
  user: null,
  role: null,
  isAuthenticated: false,
  isLoading: true,
};

function authReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, role: action.payload.role, isAuthenticated: true, isLoading: false };
    case 'LOGOUT':
      return { ...initialState, isLoading: false };
    case 'UPDATE_PROFILE':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'INIT_DONE':
      return { ...state, isLoading: false };
    default:
      return state;
  }
}

export function AuthProvider({ children }) {
  const [state, dispatch] = useReducer(authReducer, initialState);

  useEffect(() => {
    const stored = localStorage.getItem('edusphere_user');
    if (stored) {
      try {
        const user = JSON.parse(stored);
        dispatch({ type: 'LOGIN', payload: user });
      } catch {
        localStorage.removeItem('edusphere_user');
        dispatch({ type: 'INIT_DONE' });
      }
    } else {
      dispatch({ type: 'INIT_DONE' });
    }
  }, []);

  const login = async (email, password) => {
    const found = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid credentials');
    const { password: _, ...safeUser } = found;
    localStorage.setItem('edusphere_user', JSON.stringify(safeUser));
    dispatch({ type: 'LOGIN', payload: safeUser });
    return safeUser;
  };

  const logout = () => {
    localStorage.removeItem('edusphere_user');
    dispatch({ type: 'LOGOUT' });
  };

  const updateProfile = (data) => {
    const updated = { ...state.user, ...data };
    localStorage.setItem('edusphere_user', JSON.stringify(updated));
    dispatch({ type: 'UPDATE_PROFILE', payload: data });
  };

  return (
    <AuthContext.Provider value={{ ...state, login, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
