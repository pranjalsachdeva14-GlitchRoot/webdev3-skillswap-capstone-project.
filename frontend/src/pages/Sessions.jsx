import { useEffect, useState } from 'react';
import { Calendar, Check, Plus, X } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

export default function Sessions() {
  const [sessions, setSessions] = useState([]);
  const [peers, setPeers] = useState([]);
  const [tab, setTab] = useState('Scheduled');
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const [learnerId, setLearnerId] = useState('');
  const [skill, setSkill] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('18:00');
  const [duration, setDuration] = useState(60);
  const [mode, setMode] = useState('Online');
  const [meetingLink, setMeetingLink] = useState('');
  const [error, setError] = useState('');

  const loadSessions = async () => {
    setLoading(true);
    try {
      const [sessRes, usersRes] = await Promise.allSettled([
        api.get('/sessions'),
        api.get('/users'),
      ]);
      if (sessRes.status === 'fulfilled') setSessions(sessRes.value.data.sessions || []);
      if (usersRes.status === 'fulfilled') {
        const list = usersRes.value.data.users || [];
        setPeers(list);
        if (list.length > 0 && !learnerId) setLearnerId(list[0]._id);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await api.post('/sessions', {
        learnerId,
        skill,
        date,
        startTime,
        duration: Number(duration),
        mode,
        meetingLink,
      });
      setModalOpen(false);
      setSkill('');
      setMeetingLink('');
      await loadSessions();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to schedule session.');
    }
  };

  const act = async (id, action) => {
    try {
      await api.put(`/sessions/${id}/${action}`);
      await loadSessions();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed.');
    }
  };

  const filtered = sessions.filter((s) => s.status === tab);

  return (
    <DashboardLayout
      title="Learning Sessions"
      subtitle="Schedule, track, and complete your 1-on-1 skill exchange sessions."
      action={
        <button
          onClick={() => setModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Schedule Session
        </button>
      }
    >
      <div className="flex gap-2 mb-6">
        {['Scheduled', 'Completed', 'Cancelled'].map((status) => (
          <button
            key={status}
            onClick={() => setTab(status)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border cursor-pointer ${
              tab === status ? 'bg-[#0D9488] text-white border-[#0D9488]' : ''
            }`}
            style={
              tab !== status
                ? { backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }
                : undefined
            }
          >
            {status} ({sessions.filter((s) => s.status === status).length})
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner message="Loading sessions..." />
      ) : filtered.length === 0 ? (
        <div
          className="p-12 rounded-2xl border text-center"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <Calendar className="w-10 h-10 mx-auto mb-3 text-[#0D9488]/60" />
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            No {tab.toLowerCase()} sessions
          </h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((s) => (
            <div
              key={s._id}
              className="p-5 rounded-2xl border shadow-sm space-y-3"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                    {s.skill}
                  </h3>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    Teacher: {s.teacher?.fullName} · Learner: {s.learner?.fullName}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#0D9488]/10 text-[#0D9488]">
                  {s.mode}
                </span>
              </div>
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                {new Date(s.date).toLocaleDateString()} at {s.startTime} ({s.duration} mins)
              </p>
              {s.meetingLink && (
                <a
                  href={s.meetingLink}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-semibold text-[#0D9488] hover:underline block"
                >
                  Join Meeting Link →
                </a>
              )}
              {s.status === 'Scheduled' && (
                <div className="pt-2 flex gap-2">
                  <button
                    onClick={() => act(s._id, 'complete')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#10B981] text-white text-xs font-semibold cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" /> Complete
                  </button>
                  <button
                    onClick={() => act(s._id, 'cancel')}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/30 text-rose-500 text-xs font-semibold cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" /> Cancel
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div
            className="w-full max-w-md rounded-2xl border p-6 shadow-xl"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                Schedule Learning Session
              </h2>
              <button onClick={() => setModalOpen(false)} style={{ color: 'var(--text-secondary)' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && <div className="mb-3 p-3 rounded-xl bg-rose-500/10 text-rose-500 text-xs">{error}</div>}
            <form onSubmit={handleCreate} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Partner
                </label>
                <select
                  value={learnerId}
                  onChange={(e) => setLearnerId(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border text-sm"
                  style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                >
                  {peers.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.fullName}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Skill Topic
                </label>
                <input
                  type="text"
                  required
                  value={skill}
                  onChange={(e) => setSkill(e.target.value)}
                  placeholder="e.g. Python Basics"
                  className="w-full px-3 py-2.5 rounded-xl border text-sm"
                  style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    Date
                  </label>
                  <input
                    type="date"
                    required
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border text-sm"
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    Start Time
                  </label>
                  <input
                    type="time"
                    required
                    value={startTime}
                    onChange={(e) => setStartTime(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border text-sm"
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    Duration (mins)
                  </label>
                  <input
                    type="number"
                    min={15}
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border text-sm"
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    Mode
                  </label>
                  <select
                    value={mode}
                    onChange={(e) => setMode(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border text-sm"
                    style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                  >
                    <option value="Online">Online</option>
                    <option value="In-Person">In-Person</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Meeting Link / Location
                </label>
                <input
                  type="text"
                  value={meetingLink}
                  onChange={(e) => setMeetingLink(e.target.value)}
                  placeholder="https://meet.google.com/..."
                  className="w-full px-3 py-2.5 rounded-xl border text-sm"
                  style={{ backgroundColor: 'var(--bg-primary)', borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl border text-sm font-semibold cursor-pointer"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#0D9488] text-white text-sm font-semibold cursor-pointer"
                >
                  Save Session
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
