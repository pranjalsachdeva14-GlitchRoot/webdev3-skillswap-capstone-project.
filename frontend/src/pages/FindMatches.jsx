import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, Sparkles, Star } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';

export default function FindMatches() {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sendingId, setSendingId] = useState(null);
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    api
      .get('/matches')
      .then((res) => setMatches(res.data.matches || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleConnect = async (match) => {
    setSendingId(match.user._id);
    setFeedback('');
    try {
      await api.post('/requests', {
        receiverId: match.user._id,
        senderSkill: match.skillsYouCanTeachThem[0],
        receiverSkill: match.skillsTheyCanTeachYou[0],
        message: `Hi ${match.user.fullName}! We matched on SkillSwap (${match.matchScore}%). Would love to trade ${match.skillsYouCanTeachThem[0]} for ${match.skillsTheyCanTeachYou[0]}!`,
      });
      setFeedback(`Exchange request sent to ${match.user.fullName}!`);
    } catch (err) {
      setFeedback(err.response?.data?.message || 'Could not send request.');
    } finally {
      setSendingId(null);
    }
  };

  return (
    <DashboardLayout
      title="Find Skill Matches"
      subtitle="Peers who can teach what you want to learn AND want to learn what you teach."
    >
      {feedback && (
        <div className="mb-6 p-4 rounded-xl bg-[#0D9488]/10 border border-[#0D9488]/30 text-[#0D9488] text-sm font-medium">
          {feedback}
        </div>
      )}

      {loading ? (
        <LoadingSpinner message="Computing mutual skill matches..." />
      ) : matches.length === 0 ? (
        <div
          className="p-12 rounded-2xl border text-center"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <Sparkles className="w-10 h-10 mx-auto mb-3 text-[#0D9488]/60" />
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            No mutual matches found yet
          </h3>
          <p className="text-sm mt-1 mb-5 max-w-md mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Make sure you have added both &ldquo;Skills I Can Teach&rdquo; and &ldquo;Skills I Want to Learn&rdquo; in your profile.
          </p>
          <Link
            to="/profile/edit"
            className="inline-block px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold"
          >
            Update My Skills
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((m) => (
            <div
              key={m.user._id}
              className="p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0D9488] to-[#06B6D4] text-white font-bold flex items-center justify-center uppercase shrink-0">
                      {m.user.fullName?.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                        {m.user.fullName}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {m.user.institution || m.user.learningMode || 'Peer Mentor'}
                      </p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-xs font-extrabold bg-[#10B981]/10 text-[#10B981]">
                    {m.matchScore}% Match
                  </span>
                </div>

                {m.user.bio && (
                  <p className="text-xs mb-4 line-clamp-2" style={{ color: 'var(--text-secondary)' }}>
                    {m.user.bio}
                  </p>
                )}

                <div className="space-y-3 text-xs mb-5">
                  <div>
                    <span className="font-semibold block mb-1" style={{ color: 'var(--text-secondary)' }}>
                      They can teach you:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {m.skillsTheyCanTeachYou.map((sk) => (
                        <span key={sk} className="px-2.5 py-0.5 rounded-full bg-[#10B981]/10 text-[#10B981] font-medium">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold block mb-1" style={{ color: 'var(--text-secondary)' }}>
                      You can teach them:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {m.skillsYouCanTeachThem.map((sk) => (
                        <span key={sk} className="px-2.5 py-0.5 rounded-full bg-[#0D9488]/10 text-[#0D9488] font-medium">
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t flex items-center justify-between gap-3" style={{ borderColor: 'var(--border)' }}>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-amber-500" /> {m.user.rating ? m.user.rating.toFixed(1) : 'New'}
                </span>
                <button
                  onClick={() => handleConnect(m)}
                  disabled={sendingId === m.user._id}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0D9488] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  {sendingId === m.user._id ? 'Sending...' : 'Connect'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
