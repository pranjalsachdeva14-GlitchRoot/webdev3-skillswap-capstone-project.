import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Award, Calendar, Edit3, GraduationCap, MapPin, Star } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

export default function Profile() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    if (!user?._id) return;
    api
      .get(`/reviews/${user._id}`)
      .then((res) => setReviews(res.data.reviews || []))
      .catch(() => {});
  }, [user?._id]);

  return (
    <DashboardLayout
      title="My Profile"
      subtitle="Manage how peers see your skills and availability."
      action={
        <Link
          to="/profile/edit"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors"
        >
          <Edit3 className="w-4 h-4" /> Edit Profile
        </Link>
      }
    >
      <div className="space-y-6">
        {/* Profile Header Card */}
        <div
          className="p-6 sm:p-8 rounded-2xl border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-[#0D9488] to-[#06B6D4] text-white text-2xl font-extrabold flex items-center justify-center uppercase shrink-0">
              {user?.fullName?.charAt(0) || 'U'}
            </div>
            <div>
              <h2 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {user?.fullName}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                {user?.email}
              </p>
              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                {user?.institution && (
                  <span className="inline-flex items-center gap-1">
                    <GraduationCap className="w-3.5 h-3.5 text-[#0D9488]" /> {user.institution}
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#0D9488]" /> {user?.learningMode || 'Both'}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#0D9488]" /> Joined{' '}
                  {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-center px-4 py-2 rounded-xl border" style={{ borderColor: 'var(--border)' }}>
              <div className="text-xl font-extrabold text-amber-500 flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-amber-500" /> {user?.rating ? user.rating.toFixed(1) : '0.0'}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                Avg Rating
              </div>
            </div>
            <div className="text-center px-4 py-2 rounded-xl border" style={{ borderColor: 'var(--border)' }}>
              <div className="text-xl font-extrabold text-[#10B981] flex items-center justify-center gap-1">
                <Award className="w-4 h-4" /> {user?.completedExchanges || 0}
              </div>
              <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                Swaps
              </div>
            </div>
          </div>
        </div>

        {/* Bio & Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div
            className="p-6 rounded-2xl border shadow-sm"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <h3 className="text-base font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
              Biography
            </h3>
            <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-secondary)' }}>
              {user?.bio || 'No biography added yet. Click Edit Profile to introduce yourself!'}
            </p>
            <div className="text-xs space-y-1.5" style={{ color: 'var(--text-secondary)' }}>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Experience:</strong> {user?.experienceLevel || 'Beginner'}
              </div>
              <div>
                <strong style={{ color: 'var(--text-primary)' }}>Availability:</strong>{' '}
                {user?.availability || 'Not specified'}
              </div>
            </div>
          </div>

          <div
            className="p-6 rounded-2xl border shadow-sm"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <h3 className="text-base font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              Skills I Can Teach
            </h3>
            {user?.teachSkills?.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {user.teachSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#10B981]/10 text-[#10B981]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                No teaching skills listed yet.
              </p>
            )}
          </div>

          <div
            className="p-6 rounded-2xl border shadow-sm"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <h3 className="text-base font-bold mb-3" style={{ color: 'var(--text-primary)' }}>
              Skills I Want to Learn
            </h3>
            {user?.learnSkills?.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {user.learnSkills.map((sk) => (
                  <span
                    key={sk}
                    className="px-3 py-1 rounded-full text-xs font-semibold bg-[#0D9488]/10 text-[#0D9488]"
                  >
                    {sk}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                No learning goals listed yet.
              </p>
            )}
          </div>
        </div>

        {/* Reviews */}
        <div
          className="p-6 rounded-2xl border shadow-sm"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <h3 className="text-base font-bold mb-4" style={{ color: 'var(--text-primary)' }}>
            Peer Reviews ({reviews.length})
          </h3>
          {reviews.length === 0 ? (
            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
              Complete an exchange to receive your first review.
            </p>
          ) : (
            <div className="space-y-3">
              {reviews.map((rev) => (
                <div key={rev._id} className="p-4 rounded-xl border" style={{ borderColor: 'var(--border)' }}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                      {rev.reviewer?.fullName}
                    </span>
                    <span className="text-xs font-semibold text-amber-500 flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500" /> {rev.rating}/5
                    </span>
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                    {rev.comment}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
