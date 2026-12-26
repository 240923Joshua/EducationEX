import React, { useState } from 'react';
import { motion } from 'framer-motion';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';
import { CheckCircle, XCircle, Save, Users } from 'lucide-react';

export default function AttendancePage() {
  const { students, updateStudent } = useData();
  const { notify } = useNotification();

  const [attendance, setAttendance] = useState(
    students.reduce((acc, s) => ({ ...acc, [s.id]: true }), {})
  );
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [subject, setSubject] = useState('Data Structures');
  const [saved, setSaved] = useState(false);

  const SUBJECTS = ['Data Structures','Algorithms','Operating Systems','Computer Networks','Database Management','Machine Learning','Software Engineering'];

  const toggle = (id) => {
    setAttendance(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const presentCount = Object.values(attendance).filter(Boolean).length;
  const absentCount = students.length - presentCount;

  const handleSave = () => {
    // Update each student's attendance percentage in DataStore
    students.forEach(s => {
      const isPresent = attendance[s.id];
      const currentPct = s.attendance || 85;
      // Slight adjustment based on present/absent (simulate running average)
      const newPct = isPresent
        ? Math.min(100, currentPct + 0.2)
        : Math.max(0, currentPct - 0.5);
      updateStudent(s.id, { attendance: Math.round(newPct * 10) / 10 });
    });
    setSaved(true);
    notify.success('Attendance Saved', `${presentCount} present, ${absentCount} absent for ${subject} on ${date}.`);
    setTimeout(() => setSaved(false), 3000);
  };

  const markAll = (value) => {
    setAttendance(students.reduce((acc, s) => ({ ...acc, [s.id]: value }), {}));
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Attendance Register</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Mark daily class attendance</p>
          </div>
          <Button
            variant={saved ? 'accent' : 'primary'}
            icon={<Save size={16} />}
            onClick={handleSave}
          >
            {saved ? '✓ Saved!' : 'Submit Attendance'}
          </Button>
        </div>

        {/* Controls */}
        <div className="flex flex-wrap gap-3 items-center">
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="input-field max-w-xs"
          />
          <select value={subject} onChange={e => setSubject(e.target.value)} className="input-field max-w-xs">
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </select>
          <div className="flex gap-2 ml-auto">
            <button
              onClick={() => markAll(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/25 transition-colors"
            >
              All Present
            </button>
            <button
              onClick={() => markAll(false)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/15 text-rose-400 border border-rose-500/30 hover:bg-rose-500/25 transition-colors"
            >
              All Absent
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Students', value: students.length, color: 'primary' },
            { label: 'Present', value: presentCount, color: 'emerald' },
            { label: 'Absent', value: absentCount, color: 'rose' },
          ].map(s => (
            <div key={s.label} className={`glass-card p-4 text-center bg-${s.color}-500/5`}>
              <p className={`text-2xl font-bold text-${s.color}-400`}>{s.value}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</p>
            </div>
          ))}
        </div>

        <Card className="p-5">
          <div className="space-y-2">
            {students.map((s, i) => (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.02 }}
                className="flex items-center justify-between p-3 rounded-xl transition-all"
                style={{
                  background: attendance[s.id] ? 'rgba(16,185,129,0.05)' : 'rgba(239,68,68,0.05)',
                  border: `1px solid ${attendance[s.id] ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}`,
                }}
              >
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} size="sm" />
                  <div>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>{s.name}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{s.rollNo || s.dept} · Sem {s.semester}</p>
                  </div>
                </div>
                <button
                  onClick={() => toggle(s.id)}
                  className={`flex items-center gap-2 px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    attendance[s.id]
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30 hover:bg-rose-500/30'
                  }`}
                >
                  {attendance[s.id]
                    ? <><CheckCircle size={13} /> PRESENT</>
                    : <><XCircle size={13} /> ABSENT</>
                  }
                </button>
              </motion.div>
            ))}
            {students.length === 0 && (
              <div className="text-center py-12">
                <Users size={40} className="mx-auto mb-3" style={{ color: 'var(--text-faint)' }} />
                <p style={{ color: 'var(--text-muted)' }}>No students enrolled yet. Add students first.</p>
              </div>
            )}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
