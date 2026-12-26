import React from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import { useData } from '../../context/DataStore';

export default function TeacherDashboard() {
  const { students, quizzes, reports } = useData();

  const ledger = [
    { label: 'Total Students', value: students.length },
    { label: 'Active Courses', value: 3 },
    { label: 'Quizzes Created', value: quizzes.length },
    { label: 'Total Reports', value: reports.length },
  ];

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="border-b pb-4" style={{ borderColor: 'var(--border-color)' }}>
          <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            Faculty Overview
          </h2>
        </div>

        {/* Ledger Strip */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border rounded-[6px] divide-y lg:divide-y-0 lg:divide-x"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
        >
          {ledger.map(item => (
            <div key={item.label} className="p-5" style={{ borderColor: 'var(--border-color)' }}>
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {item.label}
              </p>
              <p className="font-display text-3xl font-bold tabular-nums mt-1" style={{ color: 'var(--text-primary)' }}>
                {item.value}
              </p>
            </div>
          ))}
        </div>

        {/* Asymmetric 7:5 Split */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Card className="lg:col-span-7 p-5">
            <h3 className="font-display text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Enrolled Students
            </h3>
            <div className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
              {students.slice(0, 6).map(s => (
                <div key={s.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={s.name} size="sm" />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{s.name}</p>
                      <p className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>{s.rollNo} · {s.dept}</p>
                    </div>
                  </div>
                  <Badge variant="success">GPA {s.gpa}</Badge>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-5 p-5">
            <h3 className="font-display text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Active Quizzes
            </h3>
            <div className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
              {quizzes.map(q => (
                <div key={q.id} className="py-3 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{q.title}</p>
                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      {q.subject} · <span className="font-mono">{q.questions.length} Qs</span>
                    </p>
                  </div>
                  <Badge variant="primary">{q.difficulty}</Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
