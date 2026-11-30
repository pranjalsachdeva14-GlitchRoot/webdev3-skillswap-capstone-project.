import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeftRight,
  BookOpen,
  Calendar,
  Plus,
  Sparkles,
  Star,
} from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Dashboard() {
  const { user } = useAuth();
  const [matchesCount, setMatchesCount] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [matchRes, reqRes, sessRes] = await Promise.allSettled([
          api.get('/matches'),
          api.get('/requests/received'),
          api.get('/sessions'),
        ]);
        if (matchRes.status === 'fulfilled') {
          setMatchesCount(matchRes.value.data.matches?.length || 0);
        }
        if (reqRes.status === 'fulfilled') {
          const pending = (reqRes.value.data.requests || []).filter((r) => r.status === 'Pending');
          setPendingRequests(pending.length);
        }
        if (sessRes.status === 'fulfilled') {
          setSessions((sessRes.value.data.sessions || []).slice(0, 4));
        }
      } finally {
        setLoading(false);
      }
    };
    loadDashboard();
  }, []);

  const stats = [
    {
      label: 'Skills Teaching',
      value: user?.teachSkills?.length || 0,
      icon: BookOpen,
      color: 'text-[#0D9488] bg-[#0D9488]/10',
    },
    {
      label: 'Skills Learning',
      value: user?.learnSkills?.length || 0,
      icon: Sparkles,
      color: 'text-sky-500 bg-sky-500/10',
    },
    {
      label: 'Completed Swaps',
      value: user?.completedExchanges || 0,
      icon: ArrowLeftRight,
      color: 'text-[#10B981] bg-[#10B981]/10',
    },
    {
      label: 'Average Rating',
      value: user?.rating ? user.rating.toFixed(1) : '0.0',
      icon: Star,
      color: 'text-amber-500 bg-amber-500/10',
    },
  ];

  return (
    <DashboardLayout
      title={`Welcome back, ${user?.fullName?.split(' ')[0] || 'Learner'}!`}
      subtitle="Here is an overview of your skill exchanges and upcoming sessions."
      action={
        <Link
          to="/find-matches"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors shadow-sm"
        >
          <Sparkles className="w-4 h-4" /> Find Matches ({matchesCount})
        </Link>
      }
    >
      {loading ? (
        <LoadingSpinner message="Loading dashboard..." />
      ) : (
        <div className="space-y-8">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="p-5 rounded-2xl border shadow-sm flex items-center justify-between"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                      {s.label}
                    </p>
                    <p className="text-3xl font-extrabold mt-1" style={{ color: 'var(--text-primary)' }}>
                      {s.value}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${s.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions + Upcoming Sessions */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div
              className="p-6 rounded-2xl border shadow-sm space-y-3"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
              }}
            >
              <h2 className="text-lg font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
                Quick Actions
              </h2>
              <Link
                to="/my-skills"
                className="flex items-center justify-between p-3.5 rounded-xl border hover:border-[#0D9488] transition-colors"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="text-sm font-semibold flex items-center gap-2.5" style={{ color: 'var(--text-primary)' }}>
                  <Plus className="w-4 h-4 text-[#0D9488]" /> Add a New Skill
                </span>
                <span className="text-xs text-[#0D9488]">→</span>
              </Link>
              <Link
                to="/profile/edit"
                className="flex items-center justify-between p-3.5 rounded-xl border hover:border-[#0D9488] transition-colors"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="text-sm font-semibold flex items-center gap-2.5" style={{ color: 'var(--text-primary)' }}>
                  <Sparkles className="w-4 h-4 text-[#10B981]" /> Update Teach / Learn Tags
                </span>
                <span className="text-xs text-[#0D9488]">→</span>
              </Link>
              <Link
                to="/requests"
                className="flex items-center justify-between p-3.5 rounded-xl border hover:border-[#0D9488] transition-colors"
                style={{ borderColor: 'var(--border)' }}
              >
                <span className="text-sm font-semibold flex items-center gap-2.5" style={{ color: 'var(--text-primary)' }}>
                  <ArrowLeftRight className="w-4 h-4 text-amber-500" /> Pending Requests
                </span>
                <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#0D9488]/10 text-[#0D9488]">
                  {pendingRequests}
                </span>
              </Link>
            </div>

            <div
              className="lg:col-span-2 p-6 rounded-2xl border shadow-sm"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  Upcoming Learning Sessions
                </h2>
                <Link to="/sessions" className="text-xs font-semibold text-[#0D9488] hover:underline">
                  View all →
                </Link>
              </div>
              {sessions.length === 0 ? (
                <div className="py-10 text-center">
                  <Calendar className="w-9 h-9 mx-auto mb-2 text-[#0D9488]/50" />
                  <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                    No learning sessions scheduled yet.
                  </p>
                  <Link
                    to="/sessions"
                    className="inline-block mt-3 text-xs font-semibold text-[#0D9488] hover:underline"
                  >
                    Schedule your first session
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {sessions.map((sess) => (
                    <div
                      key={sess._id}
                      className="p-4 rounded-xl border flex flex-wrap items-center justify-between gap-3"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <div>
                        <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                          {sess.skill}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                          {new Date(sess.date).toLocaleDateString()} · {sess.startTime} ({sess.duration} mins) · {sess.mode}
                        </p>
                      </div>
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                          sess.status === 'Scheduled'
                            ? 'bg-[#0D9488]/10 text-[#0D9488]'
                            : sess.status === 'Completed'
                            ? 'bg-[#10B981]/10 text-[#10B981]'
                            : 'bg-rose-500/10 text-rose-500'
                        }`}
                      >
                        {sess.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
