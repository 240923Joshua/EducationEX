import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loader2 } from 'lucide-react';

export default function ProtectedRoute({ children, allowedRoles = [] }) {
  const { isAuthenticated, isLoading, role } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center animate-pulse">
            <Loader2 size={24} className="text-white animate-spin" />
          </div>
          <p className="text-white/50 text-sm">Loading EduSphere...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  if (allowedRoles.length > 0 && !allowedRoles.includes(role)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-surface-950">
        <div className="text-center space-y-4">
          <p className="text-6xl">🚫</p>
          <h1 className="text-2xl font-bold text-white">Access Denied</h1>
          <p className="text-white/50">You don't have permission to view this page.</p>
          <button onClick={() => window.history.back()} className="btn-primary mt-4">Go Back</button>
        </div>
      </div>
    );
  }

  return children;
}
