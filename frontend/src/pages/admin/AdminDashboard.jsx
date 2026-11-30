import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, BookOpen, Flag, Users } from 'lucide-react';
import DashboardLayout from '../../components/DashboardLayout';
import LoadingSpinner from '../../components/LoadingSpinner';
import api from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.allSettled([api.get('/admin/stats'), api.get('/admin/reports')])
      .then(([stRes, repRes]) => {
        if (stRes.status === 'fulfilled') setStats(stRes.value.data);
        if (repRes.status === 'fulfilled') setReports(repRes.value.data.reports || []);
      })
      .finally(() => setLoading(false));
  }, []);

  const cards = [
    { label: 'Total Users', value: stats?.users?.total || 0, icon: Users },
    { label: 'Total Skills', value: stats?.skills?.total || 0, icon: BookOpen },
    { label: 'Total Exchanges', value: stats?.exchanges?.total || 0, icon: ArrowLeftRight },
    { label: 'Pending Reports', value: stats?.reports?.pending || 0, icon: Flag },
  ];

  return (
    <DashboardLayout
      title="Admin Dashboard"
      subtitle="Platform-wide metrics and moderation overview."
      action={
        <Link
          to="/admin/users"
          className="px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold"
        >
          Manage Users
        </Link>
      }
    >
      {loading ? (
        <LoadingSpinner message="Loading admin stats..." />
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {cards.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.label}
                  className="p-5 rounded-2xl border shadow-sm flex items-center justify-between"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
                >
                  <div>
                    <p className="text-xs font-semibold uppercase" style={{ color: 'var(--text-secondary)' }}>
                      {c.label}
                    </p>
                    <p className="text-3xl font-extrabold mt-1" style={{ color: 'var(--text-primary)' }}>
                      {c.value}
                    </p>
                  </div>
                  <div className="w-11 h-11 rounded-xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className="p-6 rounded-2xl border shadow-sm"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
              Recent Reports ({reports.length})
            </h2>
            {reports.length === 0 ? (
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                No reports filed. Community is healthy!
              </p>
            ) : (
              <div className="space-y-3">
                {reports.slice(0, 5).map((r) => (
                  <div key={r._id} className="p-4 rounded-xl border flex justify-between items-center" style={{ borderColor: 'var(--border)' }}>
                    <div>
                      <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                        {r.reason}
                      </p>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        Reported: {r.reportedUser?.fullName} by {r.reporter?.fullName}
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-500/10 text-amber-500">
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
