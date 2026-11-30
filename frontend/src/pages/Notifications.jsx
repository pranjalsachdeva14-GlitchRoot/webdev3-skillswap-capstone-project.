import { useEffect, useState } from 'react';
import { Bell, CheckCheck } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await api.get('/notifications');
      setNotifications(res.data.notifications || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const markAllRead = async () => {
    await api.put('/notifications/read-all');
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = async (id) => {
    await api.put(`/notifications/${id}/read`);
    setNotifications((prev) => prev.map((n) => (n._id === id ? { ...n, read: true } : n)));
  };

  return (
    <DashboardLayout
      title="Notifications"
      subtitle="Stay updated on requests, accepted swaps, and sessions."
      action={
        <button
          onClick={markAllRead}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-semibold hover:border-[#0D9488] cursor-pointer"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
        >
          <CheckCheck className="w-4 h-4 text-[#0D9488]" /> Mark All Read
        </button>
      }
    >
      {loading ? (
        <LoadingSpinner message="Loading notifications..." />
      ) : notifications.length === 0 ? (
        <div
          className="p-12 rounded-2xl border text-center"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <Bell className="w-10 h-10 mx-auto mb-3 text-[#0D9488]/60" />
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            You&apos;re all caught up! No notifications yet.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((n) => (
            <div
              key={n._id}
              onClick={() => !n.read && markRead(n._id)}
              className={`p-4 rounded-2xl border flex items-center justify-between gap-4 cursor-pointer transition-colors ${
                !n.read ? 'border-[#0D9488]/50 bg-[#0D9488]/5' : ''
              }`}
              style={n.read ? { backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' } : undefined}
            >
              <div>
                <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                  {n.message}
                </p>
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {new Date(n.createdAt).toLocaleString()}
                </span>
              </div>
              {!n.read && <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488] shrink-0" />}
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
