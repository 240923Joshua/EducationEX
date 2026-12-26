import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Plus, Eye, ChevronRight, User } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import ProgressBar from '../../components/ui/ProgressBar';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';

export default function StudentManagementPage() {
  const { students, addStudent, marks, attendance } = useData();
  const { notify } = useNotification();

  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState(null);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', rollNo: '', dept: 'Computer Science', semester: '1', phone: '' });
  const [loading, setLoading] = useState(false);

  const set = (f) => (e) => setForm(p => ({ ...p, [f]: e.target.value }));

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    (s.rollNo || '').toLowerCase().includes(search.toLowerCase()) ||
    (s.dept || '').toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name || !form.email) { notify.error('Missing Fields', 'Name and email required.'); return; }
    setLoading(true);
    setTimeout(() => {
      addStudent({ ...form, semester: Number(form.semester) });
      notify.success('Student Added', `${form.name} has been enrolled.`);
      setShowAdd(false);
      setForm({ name: '', email: '', rollNo: '', dept: 'Computer Science', semester: '1', phone: '' });
      setLoading(false);
    }, 400);
  };

  const studentMarks = selected ? (marks[selected.id] || []) : [];
  const avgGrade = studentMarks.length > 0
    ? Math.round(studentMarks.reduce((a, m) => a + (m.total || 0), 0) / studentMarks.length)
    : null;

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">Student Management</h2>
            <p className="text-white/50 text-sm mt-1">{students.length} enrolled students</p>
          </div>
          <Button variant="primary" icon={<Plus size={16} />} onClick={() => setShowAdd(true)}>
            Add Student
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search by name, roll no, department..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Student grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s, i) => (
            <motion.div key={s.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}>
              <Card hover className="p-5 space-y-4 cursor-pointer" onClick={() => setSelected(s)}>
                <div className="flex items-center gap-3">
                  <Avatar name={s.name} size="md" />
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-white truncate">{s.name}</p>
                    <p className="text-xs text-white/40">{s.rollNo || 'No Roll No'}</p>
                  </div>
                  <Badge variant="success" size="sm">Active</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-white/50">Attendance</span>
                    <span className={`font-semibold ${(s.attendance || 0) >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {s.attendance || 0}%
                    </span>
                  </div>
                  <ProgressBar value={s.attendance || 0} showValue={false} size="sm"
                    color={(s.attendance || 0) >= 85 ? 'bg-emerald-500' : 'bg-amber-500'} />
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-sm font-bold text-white">{s.gpa || '—'}</p>
                    <p className="text-xs text-white/40">GPA</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-sm font-bold text-white">Sem {s.semester}</p>
                    <p className="text-xs text-white/40">Semester</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2">
                    <p className="text-xs font-semibold text-primary-300 truncate">{s.dept?.split(' ')[0] || '—'}</p>
                    <p className="text-xs text-white/40">Dept</p>
                  </div>
                </div>

                <button className="w-full flex items-center justify-center gap-2 text-xs text-primary-400 hover:text-primary-300 transition-colors">
                  View Details <ChevronRight size={13} />
                </button>
              </Card>
            </motion.div>
          ))}
          {filtered.length === 0 && (
            <div className="col-span-3 glass-card p-12 text-center">
              <User size={40} className="text-white/20 mx-auto mb-3" />
              <p className="text-white/40">No students found</p>
            </div>
          )}
        </div>

        {/* Student detail modal */}
        <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Student Profile" size="lg">
          {selected && (
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <Avatar name={selected.name} size="xl" />
                <div>
                  <h3 className="text-lg font-bold text-white">{selected.name}</h3>
                  <p className="text-white/50 text-sm">{selected.rollNo} · {selected.dept}</p>
                  <p className="text-white/40 text-xs mt-1">{selected.email}</p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { l: 'GPA', v: selected.gpa || '—', c: 'emerald' },
                  { l: 'Attendance', v: `${selected.attendance || 0}%`, c: 'primary' },
                  { l: 'Semester', v: selected.semester, c: 'violet' },
                ].map(s => (
                  <div key={s.l} className={`bg-${s.c}-500/10 border border-${s.c}-500/20 rounded-xl p-3 text-center`}>
                    <p className={`text-xl font-black text-${s.c}-400`}>{s.v}</p>
                    <p className="text-xs text-white/50 mt-1">{s.l}</p>
                  </div>
                ))}
              </div>

              {studentMarks.length > 0 && (
                <div>
                  <p className="text-sm font-semibold text-white mb-3">Subject Performance</p>
                  <div className="space-y-2">
                    {studentMarks.map(m => (
                      <div key={m.subjectId} className="flex items-center gap-3">
                        <span className="text-xs text-white/60 w-36 shrink-0 truncate">{m.name}</span>
                        <div className="flex-1">
                          <ProgressBar value={m.total} max={100} showValue={false} size="sm"
                            color={m.total >= 80 ? 'bg-emerald-500' : m.total >= 60 ? 'bg-amber-500' : 'bg-rose-500'} />
                        </div>
                        <span className="text-xs font-semibold text-white w-12 text-right">{m.total}/100</span>
                        <Badge variant={m.total >= 80 ? 'success' : m.total >= 60 ? 'warning' : 'danger'} size="sm">{m.grade}</Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </Modal>

        {/* Add Student Modal */}
        <Modal isOpen={showAdd} onClose={() => setShowAdd(false)} title="Enroll New Student">
          <form onSubmit={handleAdd} className="space-y-4">
            <Input label="Full Name" placeholder="e.g. Arjun Sharma" value={form.name} onChange={set('name')} required />
            <Input label="Email" type="email" placeholder="arjun@student.edu" value={form.email} onChange={set('email')} required />
            <Input label="Roll Number" placeholder="e.g. CS2026001" value={form.rollNo} onChange={set('rollNo')} />
            <Input label="Phone" placeholder="9876543210" value={form.phone} onChange={set('phone')} />
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Department</label>
                <select className="input-field" value={form.dept} onChange={set('dept')}>
                  <option>Computer Science</option>
                  <option>Electronics</option>
                  <option>Mechanical</option>
                  <option>Info Technology</option>
                  <option>Civil Engineering</option>
                  <option>Mathematics</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm text-white/70">Semester</label>
                <select className="input-field" value={form.semester} onChange={set('semester')}>
                  {[1,2,3,4,5,6,7,8].map(n => <option key={n} value={n}>Semester {n}</option>)}
                </select>
              </div>
            </div>
            <Button type="submit" variant="primary" isLoading={loading} className="w-full">
              Enroll Student
            </Button>
          </form>
        </Modal>
      </div>
    </MainLayout>
  );
}
