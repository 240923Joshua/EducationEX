import React from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { AUDIT_LOGS } from '../../services/mockData';

export default function SystemLogsPage() {
  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">System Logs</h2>
          <p className="text-white/50 text-sm mt-1">Audit security logs and system activity</p>
        </div>

        <Card className="p-5">
          <table className="data-table">
            <thead>
              <tr>
                <th>Timestamp</th>
                <th>User</th>
                <th>Action</th>
                <th>Module</th>
                <th>IP Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {AUDIT_LOGS.map(l => (
                <tr key={l.id}>
                  <td className="text-xs font-mono text-white/40">{l.timestamp}</td>
                  <td className="font-semibold text-white">{l.user}</td>
                  <td>{l.action}</td>
                  <td><Badge variant="gray">{l.module}</Badge></td>
                  <td className="text-xs font-mono text-white/50">{l.ip}</td>
                  <td><Badge variant={l.status === 'success' ? 'success' : 'danger'}>{l.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </MainLayout>
  );
}
