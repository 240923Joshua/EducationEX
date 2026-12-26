import React from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { SYSTEM_STATS, AUDIT_LOGS } from '../../services/mockData';
import { useData } from '../../context/DataStore';

export default function AdminDashboard() {
  const { students, teachers, quizzes, reports } = useData();

  const ledger = [
    { label: 'Students', value: students.length },
    { label: 'Teachers', value: teachers.length },
    { label: 'Available Quizzes', value: quizzes.filter(q => q.status === 'available').length },
    { label: 'Reports Issued', value: reports.length },
  ];

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div className="border-b pb-4" style={{ borderColor: 'var(--border-color)' }}>
          <h2 className="font-display text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
            System Overview
          </h2>
        </div>

        {/* Ledger Strip */}
        <div
          className="grid grid-cols-2 lg:grid-cols-4 border rounded-[6px] divide-y lg:divide-y-0 lg:divide-x"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)' }}
        >
          {ledger.map((item) => (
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

        {/* Asymmetric 8:4 Split */}
        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <Card className="lg:col-span-8 p-5">
            <h3 className="font-display text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Recent Audit Logs
            </h3>
            <div className="overflow-x-auto">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>User</th>
                    <th>Action</th>
                    <th>Module</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {AUDIT_LOGS.slice(0, 6).map(l => (
                    <tr key={l.id}>
                      <td className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                        {new Date(l.timestamp).toLocaleString()}
                      </td>
                      <td className="font-mono text-xs" style={{ color: 'var(--text-primary)' }}>{l.user}</td>
                      <td style={{ color: 'var(--text-secondary)' }}>{l.action}</td>
                      <td><Badge variant="gray">{l.module}</Badge></td>
                      <td><Badge variant={l.status === 'success' ? 'success' : 'danger'}>{l.status}</Badge></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card className="lg:col-span-4 p-5 space-y-4">
            <h3 className="font-display text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Infrastructure
            </h3>
            <div className="divide-y" style={{ borderColor: 'var(--border-color)' }}>
              {[
                { label: 'System Uptime', value: SYSTEM_STATS.uptime },
                { label: 'Active Sessions', value: SYSTEM_STATS.activeNow },
                { label: 'Storage Used', value: `${SYSTEM_STATS.storageUsed} / ${SYSTEM_STATS.storageTotal}` },
                { label: 'API Calls Today', value: SYSTEM_STATS.apiCallsToday },
              ].map(row => (
                <div key={row.label} className="py-3 flex items-center justify-between">
                  <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>{row.label}</span>
                  <span className="font-mono text-sm font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
