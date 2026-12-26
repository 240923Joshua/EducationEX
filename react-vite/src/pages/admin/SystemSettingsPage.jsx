import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useNotification } from '../../context/NotificationContext';

export default function SystemSettingsPage() {
  const [appName, setAppName] = useState('EduSphere AI');
  const { notify } = useNotification();

  const handleSave = (e) => {
    e.preventDefault();
    notify.success('Settings Saved', 'System configurations updated.');
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">System Settings</h2>
          <p className="text-white/50 text-sm mt-1">Configure global application parameters</p>
        </div>

        <Card className="p-6 max-w-xl">
          <form onSubmit={handleSave} className="space-y-4">
            <Input label="Application Name" value={appName} onChange={e => setAppName(e.target.value)} />
            <div className="space-y-1.5">
              <label className="text-sm text-white/70">Maintenance Mode</label>
              <select className="input-field">
                <option value="disabled">Disabled (Normal Operation)</option>
                <option value="enabled">Enabled (Under Maintenance)</option>
              </select>
            </div>
            <Button type="submit" variant="primary">Save Configuration</Button>
          </form>
        </Card>
      </div>
    </MainLayout>
  );
}
