import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import { useData } from '../../context/DataStore';
import { useNotification } from '../../context/NotificationContext';
import { Save, BookOpen } from 'lucide-react';

export default function GradebookPage() {
  const { students, marks, updateMarks } = useData();
  const { notify } = useNotification();
  const [selectedSubject, setSelectedSubject] = useState('Data Structures');

  const SUBJECTS = ['Data Structures','Algorithms','Operating Systems','Computer Networks','Database Management','Discrete Mathematics','Machine Learning','Software Engineering'];

  // Editable local scores per student for selected subject
  const [localScores, setLocalScores] = useState(() => {
    const init = {};
    students.forEach(s => {
      const subjectMark = (marks[s.id] || []).find(m => m.name === selectedSubject);
      init[s.id] = {
        internal: subjectMark?.internal || Math.floor(Math.random() * 6 + 18),
        assignment: subjectMark?.assignment || Math.floor(Math.random() * 4 + 11),
        midterm: subjectMark?.midterm || Math.floor(Math.random() * 5 + 14),
        endterm: subjectMark?.endterm || Math.floor(Math.random() * 10 + 28),
      };
    });
    return init;
  });

  const getTotal = (s) => {
    const sc = localScores[s] || {};
    return (sc.internal || 0) + (sc.assignment || 0) + (sc.midterm || 0) + (sc.endterm || 0);
  };

  const getGrade = (total) => total >= 90 ? 'A+' : total >= 80 ? 'A' : total >= 70 ? 'B+' : total >= 60 ? 'B' : total >= 50 ? 'C' : 'F';

  const updateScore = (studentId, field, value) => {
    setLocalScores(prev => ({
      ...prev,
      [studentId]: { ...prev[studentId], [field]: Number(value) },
    }));
  };

  const handleSave = () => {
    students.forEach(s => {
      const sc = localScores[s.id] || {};
      const total = getTotal(s.id);
      updateMarks(s.id, {
        subjectId: `sub_${selectedSubject.replace(/\s/g,'_')}`,
        name: selectedSubject,
        internal: sc.internal || 0,
        assignment: sc.assignment || 0,
        midterm: sc.midterm || 0,
        endterm: sc.endterm || 0,
        total,
        grade: getGrade(total),
      });
    });
    notify.success('Gradebook Saved', `Marks for "${selectedSubject}" saved successfully.`);
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Gradebook</h2>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Assign and record student marks by subject</p>
          </div>
          <Button variant="primary" icon={<Save size={16} />} onClick={handleSave}>
            Save Marks
          </Button>
        </div>

        {/* Subject selector */}
        <div className="flex items-center gap-3">
          <BookOpen size={16} style={{ color: 'var(--text-muted)' }} />
          <select
            value={selectedSubject}
            onChange={e => setSelectedSubject(e.target.value)}
            className="input-field max-w-xs"
          >
            {SUBJECTS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>

        <Card className="p-5 overflow-x-auto">
          <table className="data-table">
            <thead>
              <tr>
                <th>Student</th>
                <th>Roll No</th>
                <th>Internal /25</th>
                <th>Assignment /15</th>
                <th>Midterm /20</th>
                <th>End Term /40</th>
                <th>Total</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              {students.map(s => {
                const sc = localScores[s.id] || {};
                const total = getTotal(s.id);
                const grade = getGrade(total);
                return (
                  <tr key={s.id}>
                    <td>
                      <div className="flex items-center gap-2">
                        <Avatar name={s.name} size="xs" />
                        <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{s.name}</span>
                      </div>
                    </td>
                    <td style={{ color: 'var(--text-muted)' }}>{s.rollNo || '—'}</td>
                    {['internal','assignment','midterm','endterm'].map(field => (
                      <td key={field}>
                        <input
                          type="number"
                          value={sc[field] || 0}
                          min={0}
                          max={field === 'endterm' ? 40 : field === 'midterm' ? 20 : field === 'internal' ? 25 : 15}
                          onChange={e => updateScore(s.id, field, e.target.value)}
                          className="input-field w-20 text-center"
                          style={{ padding: '0.35rem 0.5rem' }}
                        />
                      </td>
                    ))}
                    <td className="font-bold" style={{ color: 'var(--text-primary)' }}>{total}</td>
                    <td>
                      <Badge variant={total >= 80 ? 'success' : total >= 60 ? 'warning' : 'danger'}>
                        {grade}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Card>
      </div>
    </MainLayout>
  );
}
