import { useEffect, useState } from 'react';
import { BookOpen, Edit2, Plus, Trash2, X } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const CATEGORIES = [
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

export default function MySkills() {
  const { user } = useAuth();
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [name, setName] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [experienceLevel, setExperienceLevel] = useState('Intermediate');
  const [objectives, setObjectives] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const loadSkills = async () => {
    setLoading(true);
    try {
      const res = await api.get('/skills');
      const all = res.data.skills || [];
      setSkills(all.filter((s) => s.createdBy?._id === user?._id || s.createdBy === user?._id));
    } catch {
      setError('Failed to load skills.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user?._id) loadSkills();
  }, [user?._id]);

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setCategory(CATEGORIES[0]);
    setDescription('');
    setExperienceLevel('Intermediate');
    setObjectives('');
    setError('');
    setModalOpen(true);
  };

  const openEdit = (sk) => {
    setEditingId(sk._id);
    setName(sk.name);
    setCategory(sk.category);
    setDescription(sk.description || '');
    setExperienceLevel(sk.experienceLevel || 'Intermediate');
    setObjectives(Array.isArray(sk.learningObjectives) ? sk.learningObjectives.join(', ') : '');
    setError('');
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      name: name.trim(),
      category,
      description: description.trim(),
      experienceLevel,
      learningObjectives: objectives
        .split(',')
        .map((o) => o.trim())
        .filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/skills/${editingId}`, payload);
      } else {
        await api.post('/skills', payload);
      }
      setModalOpen(false);
      await loadSkills();
    } catch (err) {
      setError(err.response?.data?.message || 'Could not save skill.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this skill?')) return;
    try {
      await api.delete(`/skills/${id}`);
      setSkills((prev) => prev.filter((s) => s._id !== id));
    } catch {
      alert('Failed to delete skill.');
    }
  };

  return (
    <DashboardLayout
      title="My Skills"
      subtitle="Publish detailed skill listings so other students can learn from you."
      action={
        <button
          onClick={openCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" /> Add New Skill
        </button>
      }
    >
      {loading ? (
        <LoadingSpinner message="Loading your skills..." />
      ) : skills.length === 0 ? (
        <div
          className="p-12 rounded-2xl border text-center"
          style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
        >
          <BookOpen className="w-10 h-10 mx-auto mb-3 text-[#0D9488]/60" />
          <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
            You haven&apos;t added any skills yet
          </h3>
          <p className="text-sm mt-1 mb-5" style={{ color: 'var(--text-secondary)' }}>
            Share what you know so peers can find you in Explore Skills.
          </p>
          <button
            onClick={openCreate}
            className="px-5 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold cursor-pointer"
          >
            Add Your First Skill
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((sk) => (
            <div
              key={sk._id}
              className="p-6 rounded-2xl border shadow-sm flex flex-col justify-between"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#0D9488]/10 text-[#0D9488]">
                    {sk.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-[#10B981]/10 text-[#10B981]">
                    {sk.experienceLevel}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {sk.name}
                </h3>
                <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                  {sk.description || 'No description provided.'}
                </p>
              </div>
              <div className="pt-4 border-t flex items-center justify-end gap-2" style={{ borderColor: 'var(--border)' }}>
                <button
                  onClick={() => openEdit(sk)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border text-xs font-semibold hover:border-[#0D9488] cursor-pointer"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
                >
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(sk._id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-rose-500/30 text-xs font-semibold text-rose-500 hover:bg-rose-500/10 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div
            className="w-full max-w-lg rounded-2xl border p-6 shadow-xl"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                {editingId ? 'Edit Skill' : 'Add New Skill'}
              </h2>
              <button onClick={() => setModalOpen(false)} style={{ color: 'var(--text-secondary)' }}>
                <X className="w-5 h-5" />
              </button>
            </div>
            {error && (
              <div className="mb-3 p-3 rounded-xl bg-rose-500/10 text-rose-500 text-xs font-medium">{error}</div>
            )}
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Skill Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. React Hooks & State"
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                    Level
                  </label>
                  <select
                    value={experienceLevel}
                    onChange={(e) => setExperienceLevel(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
                    style={{
                      backgroundColor: 'var(--bg-primary)',
                      borderColor: 'var(--border)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What will you cover in your sessions?"
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1" style={{ color: 'var(--text-primary)' }}>
                  Learning Objectives (comma-separated)
                </label>
                <input
                  type="text"
                  value={objectives}
                  onChange={(e) => setObjectives(e.target.value)}
                  placeholder="Basics, Live Project, Best Practices"
                  className="w-full px-3.5 py-2.5 rounded-xl border text-sm outline-none"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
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
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] cursor-pointer"
                >
                  {saving ? 'Saving...' : editingId ? 'Update Skill' : 'Create Skill'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}
