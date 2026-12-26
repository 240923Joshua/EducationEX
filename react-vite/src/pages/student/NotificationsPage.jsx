import React from 'react';
import { motion } from 'framer-motion';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';
import { Bell, CheckCircle, Trash2, BookOpen, Trophy, FileText, Calendar, AlertCircle } from 'lucide-react';

const TYPE_ICONS = {
  marks:      { icon: Trophy,       color: 'text-amber-400',   bg: 'bg-amber-500/10'   },
  quiz:       { icon: BookOpen,     color: 'text-primary-400', bg: 'bg-primary-500/10' },
  report:     { icon: FileText,     color: 'text-violet-400',  bg: 'bg-violet-500/10'  },
  event:      { icon: Calendar,     color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
  attendance: { icon: AlertCircle,  color: 'text-rose-400',    bg: 'bg-rose-500/10'    },
  assignment: { icon: BookOpen,     color: 'text-blue-400',    bg: 'bg-blue-500/10'    },
  general:    { icon: Bell,         color: 'text-white/60',    bg: 'bg-white/5'         },
};

const relTime = (ts) => {
  try {
    const diff = Date.now() - new Date(ts).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  } catch { return ''; }
};

export default function NotificationsPage() {
  const { notifications, markNotifRead, markAllNotifsRead } = useData();
  const { notify } = useNotification();

  const unread = notifications.filter(n => !n.read).length;

  const handleMarkAll = () => {
    markAllNotifsRead();
    notify.success('Updated', 'All notifications marked as read.');
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Notifications</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              {unread > 0 ? `${unread} unread` : 'All caught up!'}
            </p>
          </div>
          {unread > 0 && (
            <Button variant="secondary" size="sm" icon={<CheckCircle size={14} />} onClick={handleMarkAll}>
              Mark All Read
            </Button>
          )}
        </div>

        {notifications.length === 0 ? (
          <div className="glass-card p-16 text-center">
            <Bell size={48} className="mx-auto mb-4" style={{ color: 'var(--text-faint)' }} />
            <p className="font-medium" style={{ color: 'var(--text-muted)' }}>No notifications yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((n, i) => {
              const typeInfo = TYPE_ICONS[n.type] || TYPE_ICONS.general;
              const Icon = typeInfo.icon;
              return (
                <motion.div
                  key={n.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.03 }}
                  onClick={() => markNotifRead(n.id)}
                  className="glass-card p-4 flex items-start gap-4 cursor-pointer transition-all hover:scale-[1.01]"
                  style={!n.read ? { borderColor: 'rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.05)' } : {}}
                >
                  <div className={`p-2.5 rounded-xl shrink-0 ${typeInfo.bg}`}>
                    <Icon size={18} className={typeInfo.color} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{n.title}</p>
                      <span className="text-xs shrink-0" style={{ color: 'var(--text-faint)' }}>
                        {relTime(n.timestamp)}
                      </span>
                    </div>
                    <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>{n.message}</p>
                  </div>
                  {!n.read && <Badge variant="primary" size="sm">New</Badge>}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </MainLayout>
  );
}
