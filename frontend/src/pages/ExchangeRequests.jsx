import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeftRight, Check, MessageSquare, X } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

export default function ExchangeRequests() {
  const [tab, setTab] = useState('received');
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadAll = async () => {
    setLoading(true);
    try {
      const [recRes, sentRes] = await Promise.all([
        api.get('/requests/received'),
        api.get('/requests/sent'),
      ]);
      setReceived(recRes.data.requests || []);
      setSent(sentRes.data.requests || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const act = async (id, action) => {
    try {
      await api.put(`/requests/${id}/${action}`);
      await loadAll();
    } catch (err) {
      alert(err.response?.data?.message || 'Action failed');
    }
  };

  const activeList = [...received, ...sent].filter((r) => r.status === 'Accepted');
  const completedList = [...received, ...sent].filter((r) => r.status === 'Completed');
  const pendingReceived = received.filter((r) => r.status === 'Pending');
  const pendingSent = sent.filter((r) => r.status === 'Pending');

  const tabs = [
    { key: 'received', label: `Received (${pendingReceived.length})` },
    { key: 'sent', label: `Sent (${pendingSent.length})` },
    { key: 'active', label: `Active (${activeList.length})` },
    { key: 'completed', label: `Completed (${completedList.length})` },
  ];

  const list =
    tab === 'received'
      ? pendingReceived
      : tab === 'sent'
      ? pendingSent
      : tab === 'active'
      ? activeList
      : completedList;

  return (
    <DashboardLayout title="Exchange Requests" subtitle="Manage incoming, outgoing, active, and completed skill swaps.">
      <div className="flex flex-wrap gap-2 mb-6">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors cursor-pointer ${
              tab === t.key ? 'bg-[#0D9488] text-white border-[#0D9488]' : ''
            }`}
            style={
              tab !== t.key
                ? { backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)', color: 'var(--text-secondary)' }
                : undefined
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <LoadingSpinner message="Loading exchange requests..." />
      ) : list.length === 0 ? (
        <div
          className="p-12 rounded-2xl border text-center"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <ArrowLeftRight className="w-10 h-10 mx-auto mb-3 text-[#0D9488]/60" />
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            No requests in this tab
          </h3>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            Visit Find Matches to connect with new skill partners.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((req) => (
            <div
              key={req._id}
              className="p-5 rounded-2xl border shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                    {req.sender?.fullName} ↔ {req.receiver?.fullName}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#0D9488]/10 text-[#0D9488]">
                    {req.status}
                  </span>
                </div>
                <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                  Offering <strong>{req.senderSkill}</strong> for <strong>{req.receiverSkill}</strong>
                </p>
                {req.message && (
                  <p className="text-sm mt-2" style={{ color: 'var(--text-secondary)' }}>
                    &ldquo;{req.message}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {tab === 'received' && (
                  <>
                    <button
                      onClick={() => act(req._id, 'accept')}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#10B981] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" /> Accept
                    </button>
                    <button
                      onClick={() => act(req._id, 'reject')}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-rose-500/30 text-rose-500 text-xs font-semibold cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Reject
                    </button>
                  </>
                )}
                {tab === 'sent' && (
                  <button
                    onClick={() => act(req._id, 'cancel')}
                    className="px-3.5 py-2 rounded-xl border border-rose-500/30 text-rose-500 text-xs font-semibold cursor-pointer"
                  >
                    Cancel Request
                  </button>
                )}
                {tab === 'active' && (
                  <>
                    <Link
                      to="/messages"
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border text-xs font-semibold"
                      style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#0D9488]" /> Message
                    </Link>
                    <button
                      onClick={() => act(req._id, 'complete')}
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#10B981] text-white text-xs font-semibold cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" /> Mark Completed
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
