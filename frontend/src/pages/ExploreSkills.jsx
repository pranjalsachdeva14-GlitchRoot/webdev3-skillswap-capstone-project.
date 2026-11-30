import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BookOpen, Search, User } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import LoadingSpinner from '../components/LoadingSpinner';
import api from '../services/api';
import { demoSkills } from '../data/demoSkills';

const CATEGORIES = [
  'All',
  'Programming',
  'Web Development',
  'Graphic Design',
  'UI/UX Design',
  'Photography',
  'Video Editing',
  'Languages',
  'Music',
  'Digital Marketing',
  'Business',
  'Data Science',
  'Cybersecurity',
];

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced', 'Expert'];

export default function ExploreSkills() {
  const [searchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'All';

  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showingDemoSkills, setShowingDemoSkills] = useState(false);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState(initialCat);
  const [level, setLevel] = useState('All');

  useEffect(() => {
    const fetchSkills = async () => {
      setLoading(true);
      setError('');
      try {
        const params = {};
        if (search.trim()) params.search = search.trim();
        if (category !== 'All') params.category = category;
        if (level !== 'All') params.experienceLevel = level;
        const res = await api.get('/skills', { params });
        setSkills(res.data.skills || []);
        setShowingDemoSkills(false);
      } catch (err) {
        // Keep the public explore page useful when the optional local backend
        // or its MongoDB connection has not been configured yet.
        if (!err.response || err.response.status >= 500) {
          const query = search.trim().toLowerCase();
          setSkills(
            demoSkills.filter((skill) =>
              (category === 'All' || skill.category === category) &&
              (level === 'All' || skill.experienceLevel === level) &&
              (!query || `${skill.name} ${skill.category} ${skill.description}`.toLowerCase().includes(query))
            )
          );
          setShowingDemoSkills(true);
        } else {
          setError(err.response.data?.message || 'Could not load skills right now.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, [search, category, level]);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Explore Skills
          </h1>
          <p className="mt-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Discover what peers are teaching across 12+ categories.
          </p>
        </div>

        {showingDemoSkills && (
          <div className="mb-6 rounded-xl border border-amber-300/60 bg-amber-500/10 px-4 py-3 text-sm" style={{ color: 'var(--text-secondary)' }}>
            Showing a sample skills catalog because the backend is unavailable. Connect MongoDB and start the backend to see live skills.
          </div>
        )}

        {/* Search & Level Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-secondary)' }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search skills by name, topic, or category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-[#0D9488]/40"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="px-4 py-2.5 rounded-xl border text-sm outline-none"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {LEVELS.map((lv) => (
              <option key={lv} value={lv}>
                {lv === 'All' ? 'All Levels' : lv}
              </option>
            ))}
          </select>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                  active ? 'bg-[#0D9488] text-white border-[#0D9488]' : 'hover:border-[#0D9488]'
                }`}
                style={
                  !active
                    ? {
                        backgroundColor: 'var(--bg-card)',
                        borderColor: 'var(--border)',
                        color: 'var(--text-secondary)',
                      }
                    : undefined
                }
              >
                {cat}
              </button>
            );
          })}
        </div>

        {loading ? (
          <LoadingSpinner message="Loading skills..." />
        ) : error ? (
          <div className="p-6 rounded-2xl border text-center" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}>
            <p className="text-sm text-rose-500 font-medium">{error}</p>
          </div>
        ) : skills.length === 0 ? (
          <div className="p-12 rounded-2xl border text-center" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}>
            <BookOpen className="w-10 h-10 mx-auto mb-3 text-[#0D9488]/60" />
            <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
              No skills match your filters
            </h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Try clearing your search or selecting another category.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill) => (
              <div
                key={skill._id}
                className="p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#0D9488]/10 text-[#0D9488]">
                      {skill.category}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#10B981]/10 text-[#10B981]">
                      {skill.experienceLevel}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {skill.name}
                  </h3>
                  <p className="text-sm line-clamp-2 mb-4" style={{ color: 'var(--text-secondary)' }}>
                    {skill.description || 'Peer-led skill exchange session.'}
                  </p>
                </div>

                <div
                  className="pt-4 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                >
                  <span className="inline-flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#0D9488]" />
                    {skill.createdBy?.fullName || 'Community Member'}
                  </span>
                  <Link to="/find-matches" className="font-semibold text-[#0D9488] hover:underline">
                    Find Match →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
