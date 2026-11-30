import { useState } from 'react';
import { Lock, Moon, Sun } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [msg, setMsg] = useState('');
  const [err, setErr] = useState('');

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setMsg('');
    setErr('');
    if (newPassword !== confirmPassword) {
      setErr('New passwords do not match.');
      return;
    }
    try {
      await api.put('/users/change-password', { currentPassword, newPassword });
      setMsg('Password updated successfully!');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (error) {
      setErr(error.response?.data?.message || 'Failed to update password.');
    }
  };

  return (
    <DashboardLayout title="Settings" subtitle="Customize your SkillSwap theme and account security.">
      <div className="max-w-2xl space-y-6">
        {/* Theme Switcher Card */}
        <div
          className="p-6 rounded-2xl border shadow-sm"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <h2 className="text-lg font-bold mb-1" style={{ color: 'var(--text-primary)' }}>
            Appearance &amp; Theme
          </h2>
          <p className="text-xs mb-4" style={{ color: 'var(--text-secondary)' }}>
            Switch between Light Mode and Dark Mode across the entire SkillSwap platform.
          </p>

          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                theme === 'light' ? 'border-[#0D9488] ring-2 ring-[#0D9488]/30' : ''
              }`}
              style={{ backgroundColor: '#F8FAFC', color: '#172033', borderColor: theme === 'light' ? '#0D9488' : 'var(--border)' }}
            >
              <div className="flex items-center gap-2 font-bold text-sm mb-1">
                <Sun className="w-4 h-4 text-amber-500" /> Light Theme
              </div>
              <p className="text-xs text-slate-500">Clean, bright SaaS workspace</p>
            </button>

            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                theme === 'dark' ? 'border-[#0D9488] ring-2 ring-[#0D9488]/30' : ''
              }`}
              style={{ backgroundColor: '#0B1120', color: '#F1F5F9', borderColor: theme === 'dark' ? '#0D9488' : 'var(--border)' }}
            >
              <div className="flex items-center gap-2 font-bold text-sm mb-1">
                <Moon className="w-4 h-4 text-teal-400" /> Dark Theme
              </div>
              <p className="text-xs text-slate-400">Easy on the eyes at night</p>
            </button>
          </div>
        </div>

        {/* Change Password */}
        <form
          onSubmit={handlePasswordChange}
          className="p-6 rounded-2xl border shadow-sm space-y-4"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-[#0D9488]" />
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              Change Password
            </h2>
          </div>

          {msg && <div className="p-3 rounded-xl bg-[#10B981]/10 text-[#10B981] text-xs font-medium">{msg}</div>}
          {err && <div className="p-3 rounded-xl bg-rose-500/10 text-rose-500 text-xs font-medium">{err}</div>}

          <input
            type="password"
            required
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Current password"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
            style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          />
          <input
            type="password"
            required
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password (min 6 chars)"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
            style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          />
          <input
            type="password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
            style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          />
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] cursor-pointer"
          >
            Update Password
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
