import React, { useState } from 'react';
import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Avatar from '../../components/ui/Avatar';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';
import { User, Mail, Phone, BookOpen, Lock } from 'lucide-react';

export default function StudentProfilePage() {
  const { user, updateProfile } = useAuth();
  const { notify } = useNotification();
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    bio: user?.bio || '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    updateProfile(formData);
    notify.success('Profile updated', 'Your profile details have been saved.');
  };

  return (
    <MainLayout>
      <div className="space-y-6 max-w-screen-xl">
        <div>
          <h2 className="text-2xl font-bold text-white">Student Profile</h2>
          <p className="text-white/50 text-sm mt-1">Manage your account information and academic details</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="p-6 text-center space-y-4">
            <div className="flex justify-center">
              <Avatar name={user?.name || ''} size="xl" status="online" />
            </div>
            <div>
              <h3 className="font-bold text-white text-lg">{user?.name}</h3>
              <p className="text-xs text-primary-400 font-semibold uppercase tracking-wider">{user?.role}</p>
            </div>
            <div className="text-xs text-white/50 space-y-1 text-left bg-white/5 p-3 rounded-xl">
              <p><span className="text-white/30">Roll No:</span> {user?.rollNo || 'CS2021001'}</p>
              <p><span className="text-white/30">Department:</span> {user?.department || 'Computer Science'}</p>
              <p><span className="text-white/30">Semester:</span> {user?.semester || 4}</p>
            </div>
          </Card>

          <Card className="md:col-span-2 p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-base font-bold text-white mb-2">Edit Information</h3>
              <Input label="Full Name" name="name" value={formData.name} onChange={handleChange} icon={User} required />
              <Input label="Email Address" name="email" type="email" value={formData.email} onChange={handleChange} icon={Mail} required disabled />
              <Input label="Phone Number" name="phone" value={formData.phone} onChange={handleChange} icon={Phone} />
              
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-white/70">Bio</label>
                <textarea
                  name="bio"
                  value={formData.bio}
                  onChange={handleChange}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 hover:border-white/20 rounded-xl p-3 text-white text-sm outline-none focus:ring-2 focus:ring-primary-500/50"
                  placeholder="Tell us about your academic interests..."
                />
              </div>

              <Button type="submit" variant="primary">Save Changes</Button>
            </form>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
}
