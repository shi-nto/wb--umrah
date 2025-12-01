import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { userApi } from '../api';
import { Input } from '../components/Input';
import { Button } from '../components/Button';

export const ProfilePage: React.FC = () => {
  const { user, logout } = useAuth();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage(null);
    if (!user) return;
    if (newPassword !== confirmPassword) {
      setMessage('New password and confirmation do not match.');
      return;
    }

    setIsSaving(true);
    try {
      await userApi.update(user.id, { password: newPassword });
      setMessage('Password updated successfully. Please login again.');
      // log out user to force re-login
      await logout();
    } catch (err: any) {
      setMessage(err.response?.data?.message || 'Failed to update password');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <p className="text-sm text-gray-700">Name: {user?.name}</p>
        <p className="text-sm text-gray-700">Email: {user?.email}</p>
        <p className="text-sm text-gray-700">Role: {(user as any)?.role ?? 'agent'}</p>
      </div>

      <form onSubmit={handleChangePassword} className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Change Password</h2>
        {message && <div className="mb-4 text-sm text-red-600">{message}</div>}
        <Input label="Current Password" name="current" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        <Input label="New Password" name="new" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <Input label="Confirm New Password" name="confirm" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />

        <div className="flex justify-end mt-4">
          <Button type="submit" isLoading={isSaving}>Change Password</Button>
        </div>
      </form>
    </div>
  );
};
