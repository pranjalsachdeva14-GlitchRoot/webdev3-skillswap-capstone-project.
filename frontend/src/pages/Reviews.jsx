import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Reviews() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [avg, setAvg] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user?._id) return;
    api
      .get(`/reviews/${user._id}`)
      .then((res) => {
        setReviews(res.data.reviews || []);
        setAvg(res.data.averageRating || 0);
      })
      .finally(() => setLoading(false));
  }, [user?._id]);

  return (
    <DashboardLayout title="Reviews & Ratings" subtitle="Feedback from peers you have exchanged skills with.">
      {loading ? (
        <LoadingSpinner message="Loading reviews..." />
      ) : (
        <div className="space-y-6">
          <div
            className="p-6 rounded-2xl border shadow-sm flex items-center gap-6"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <div className="text-4xl font-extrabold text-amber-500">{avg.toFixed(1)}</div>
            <div>
              <div className="flex gap-1 mb-1">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`w-5 h-5 ${n <= Math.round(avg) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`}
                  />
                ))}
              </div>
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                Based on {reviews.length} peer review{reviews.length === 1 ? '' : 's'}
              </p>
            </div>
          </div>

          {reviews.length === 0 ? (
            <div
              className="p-12 rounded-2xl border text-center"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                No reviews yet. Complete a skill exchange to receive feedback!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((r) => (
                <div
                  key={r._id}
                  className="p-5 rounded-2xl border shadow-sm"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
                      {r.reviewer?.fullName}
                    </span>
                    <span className="text-xs font-semibold text-amber-500 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500" /> {r.rating}/5
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {r.comment || 'Great exchange!'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </DashboardLayout>
  );
}
