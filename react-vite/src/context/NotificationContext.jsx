import React, { createContext, useContext, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react';

const NotificationContext = createContext(null);

const ICONS = {
  success: <CheckCircle size={18} className="text-emerald-400" />,
  error: <XCircle size={18} className="text-rose-400" />,
  warning: <AlertTriangle size={18} className="text-amber-400" />,
  info: <Info size={18} className="text-blue-400" />,
};

const COLORS = {
  success: 'border-emerald-500/30 bg-emerald-500/10',
  error: 'border-rose-500/30 bg-rose-500/10',
  warning: 'border-amber-500/30 bg-amber-500/10',
  info: 'border-blue-500/30 bg-blue-500/10',
};

const ToastItem = React.forwardRef(function ToastItem({ id, type, title, message, onRemove }, ref) {
  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: 50, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className={`flex items-start gap-3 p-4 rounded-xl border backdrop-blur-md ${COLORS[type]} shadow-card-hover max-w-sm w-full`}
    >
      <div className="mt-0.5 shrink-0">{ICONS[type]}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white">{title}</p>
        {message && <p className="text-xs text-white/60 mt-0.5">{message}</p>}
      </div>
      <button onClick={() => onRemove(id)} className="text-white/40 hover:text-white transition-colors shrink-0">
        <X size={14} />
      </button>
    </motion.div>
  );
});

function ToastContainer({ notifications, removeNotification }) {
  return createPortal(
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-2 items-end">
      <AnimatePresence mode="popLayout">
        {notifications.map(n => (
          <ToastItem key={n.id} {...n} onRemove={removeNotification} />
        ))}
      </AnimatePresence>
    </div>,
    document.body
  );
}

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((type, title, message, duration = 4000) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2);
    setNotifications(prev => [...prev, { id, type, title, message }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, duration);
  }, []);

  const removeNotification = useCallback((id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const notify = {
    success: (title, message) => addNotification('success', title, message),
    error: (title, message) => addNotification('error', title, message),
    warning: (title, message) => addNotification('warning', title, message),
    info: (title, message) => addNotification('info', title, message),
  };

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, removeNotification, notify }}>
      {children}
      <ToastContainer notifications={notifications} removeNotification={removeNotification} />
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotification must be used within NotificationProvider');
  return ctx;
}
