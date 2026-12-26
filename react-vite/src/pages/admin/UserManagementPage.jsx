import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, UserCheck, UserX, Search, Trash2, Shield } from 'lucide-react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Avatar from '../../components/ui/Avatar';
import Button from '../../components/ui/Button';
import Modal from '../../components/ui/Modal';
import Input from '../../components/ui/Input';
import Tabs from '../../components/ui/Tabs';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';

export default function UserManagementPage() {
  const { students, teachers, addStudent, addTeacher, removeStudent, removeTeacher } = useData();
  const { notify } = useNotification();

  const [tab, setTab] = useState('students');
  const [isModalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', email: '', role: 'student', dept: 'Computer Science', phone: '', qualification: '' });
  const [loading, setLoading] = useState(false);

  const set = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) {
      notify.error('Missing Fields', 'Please fill in name and email.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      if (form.role === 'student') {
        addStudent({
          name: form.name,
          email: form.email,
          dept: form.dept,
          phone: form.phone,
          rollNo: `CS${new Date().getFullYear()}${Math.floor(Math.random() * 900 + 100)}`,
          semester: 1,
        });
      } else {
        addTeacher({
          name: form.name,
          email: form.email,
          dept: form.dept,
          phone: form.phone,
          qualification: form.qualification || 'M.Tech',
          subjects: [],
        });
      }
      notify.success('User Created', `${form.name} has been added successfully.`);
      setModalOpen(false);
      setForm({ name: '', email: '', role: 'student', dept: 'Computer Science', phone: '', qualification: '' });
      setLoading(false);
    }, 400);
  };

  const handleRemoveStudent = (id, name) => {
    removeStudent(id);
    notify.info('User Removed', `${name} has been removed.`);
  };

  const handleRemoveTeacher = (id, name) => {
    removeTeacher(id);
    notify.info('User Removed', `${name} has been removed.`);
  };

  const filteredStudents = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    (s.email || '').toLowerCase().includes(search.toLowerCase()) ||
    (s.rollNo || '').toLowerCase().includes(search.toLowerCase())
  );

  const filteredTeachers = teachers.filter(t =>
    t.name.toLowerCase().includes(search.toLowerCase()) ||
    (t.email || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-white">User Management</h2>
            <p className="text-white/50 text-sm mt-1">
              {students.length} students · {teachers.length} teachers
            </p>
          </div>
          <Button variant="primary" icon={<Plus size={16} />} onClick={() => setModalOpen(true)}>
            Add New User
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
          <input
            type="text"
            placeholder="Search by name, email, or roll no..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="input-field pl-10"
          />
        </div>

        {/* Tabs */}
        <Tabs
          tabs={[
            { id: 'students', label: 'Students', count: filteredStudents.length },
            { id: 'teachers', label: 'Teachers', count: filteredTeachers.length },
          ]}
          activeTab={tab}
          onChange={setTab}
        />

        {tab === 'students' && (
          <Card className="p-5 overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Roll No</th>
                  <th>Department</th>
                  <th>Semester</th>
                  <th>GPA</th>
                  <th>Attendance</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar name={s.name} size="xs" />
                        <div>
                          <p className="font-semibold text-white text-sm">{s.name}</p>
                          <p className="text-xs text-white/40">{s.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-white/70">{s.rollNo || '—'}</td>
                    <td className="text-white/70">{s.dept}</td>
                    <td className="text-white/70">Sem {s.semester}</td>
                    <td><span className="font-semibold text-emerald-400">{s.gpa || '—'}</span></td>
                    <td>
                      <span className={`font-semibold ${(s.attendance || 0) >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {s.attendance || 0}%
                      </span>
                    </td>
                    <td><Badge variant="success">Active</Badge></td>
                    <td>
                      <button
                        onClick={() => handleRemoveStudent(s.id, s.name)}
                        className="text-rose-400 hover:text-rose-300 transition-colors"
                        title="Remove student"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredStudents.length === 0 && (
                  <tr><td colSpan={8} className="text-center text-white/30 py-8">No students found</td></tr>
                )}
              </tbody>
            </table>
          </Card>
        )}

        {tab === 'teachers' && (
          <Card className="p-5 overflow-x-auto">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Teacher</th>
                  <th>Department</th>
                  <th>Qualification</th>
                  <th>Subjects</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTeachers.map(t => (
                  <tr key={t.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar name={t.name} size="xs" />
                        <div>
                          <p className="font-semibold text-white text-sm">{t.name}</p>
                          <p className="text-xs text-white/40">{t.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="text-white/70">{t.dept}</td>
                    <td className="text-white/70">{t.qualification || '—'}</td>
                    <td className="text-white/70 text-xs">{(t.subjects || []).slice(0, 2).join(', ') || '—'}</td>
                    <td className="text-white/50 text-xs">{t.joinedDate || '—'}</td>
                    <td><Badge variant="primary">Active</Badge></td>
                    <td>
                      <button
                        onClick={() => handleRemoveTeacher(t.id, t.name)}
                        className="text-rose-400 hover:text-rose-300 transition-colors"
                        title="Remove teacher"
                      >
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
                {filteredTeachers.length === 0 && (
                  <tr><td colSpan={7} className="text-center text-white/30 py-8">No teachers found</td></tr>
                )}
              </tbody>
            </table>
          </Card>
        )}

        {/* Add User Modal */}
        <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Create New Account">
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm text-white/70">Role</label>
              <select className="input-field" value={form.role} onChange={set('role')}>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
            </div>
            <Input label="Full Name" placeholder="e.g. Arjun Sharma" value={form.name} onChange={set('name')} required />
            <Input label="Email" type="email" placeholder="user@edu.com" value={form.email} onChange={set('email')} required />
            <Input label="Phone" placeholder="9876543210" value={form.phone} onChange={set('phone')} />
            <div className="space-y-1.5">
              <label className="text-sm text-white/70">Department</label>
              <select className="input-field" value={form.dept} onChange={set('dept')}>
                <option>Computer Science</option>
                <option>Electronics</option>
                <option>Mechanical</option>
                <option>Info Technology</option>
                <option>Mathematics</option>
                <option>Civil Engineering</option>
              </select>
            </div>
            {form.role === 'teacher' && (
              <Input label="Qualification" placeholder="Ph.D Computer Science" value={form.qualification} onChange={set('qualification')} />
            )}
            <Button type="submit" variant="primary" isLoading={loading} className="w-full">
              Create Account
            </Button>
          </form>
        </Modal>
      </div>
    </MainLayout>
  );
}
