import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';

export default function EditProfile() {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.fullName || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [institution, setInstitution] = useState(user?.institution || '');
  const [experienceLevel, setExperienceLevel] = useState(user?.experienceLevel || 'Beginner');
  const [availability, setAvailability] = useState(user?.availability || '');
  const [learningMode, setLearningMode] = useState(user?.learningMode || 'Both');
  const [profileImage, setProfileImage] = useState(user?.profileImage || '');
  const [teachSkillsText, setTeachSkillsText] = useState((user?.teachSkills || []).join(', '));
  const [learnSkillsText, setLearnSkillsText] = useState((user?.learnSkills || []).join(', '));

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const parseTags = (text) =>
    text
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setMessage('');
    try {
      await updateProfile({
        fullName,
        bio,
        institution,
        experienceLevel,
        availability,
        learningMode,
        profileImage,
        teachSkills: parseTags(teachSkillsText),
        learnSkills: parseTags(learnSkillsText),
      });
      setMessage('Profile updated successfully!');
      setTimeout(() => navigate('/profile'), 700);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const inputStyle = {
    backgroundColor: 'var(--bg-primary)',
    borderColor: 'var(--border)',
    color: 'var(--text-primary)',
  };

  return (
    <DashboardLayout title="Edit Profile" subtitle="Keep your skills and availability up to date for better matches.">
      <form
        onSubmit={handleSubmit}
        className="max-w-3xl p-6 sm:p-8 rounded-2xl border shadow-sm space-y-5"
        style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
      >
        {message && (
          <div className="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/30 text-[#10B981] text-sm font-medium">
            {message}
          </div>
        )}
        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-sm font-medium">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#0D9488]"
              style={inputStyle}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              College / Institution
            </label>
            <input
              type="text"
              value={institution}
              onChange={(e) => setInstitution(e.target.value)}
              placeholder="e.g. IIT Delhi"
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#0D9488]"
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Biography
          </label>
          <textarea
            rows={3}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Tell peers about your background and learning goals..."
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#0D9488]"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Skills You Can Teach (comma-separated)
          </label>
          <input
            type="text"
            value={teachSkillsText}
            onChange={(e) => setTeachSkillsText(e.target.value)}
            placeholder="Python, JavaScript, Node.js"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#0D9488]"
            style={inputStyle}
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Skills You Want to Learn (comma-separated)
          </label>
          <input
            type="text"
            value={learnSkillsText}
            onChange={(e) => setLearnSkillsText(e.target.value)}
            placeholder="Figma, Graphic Design, Guitar"
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#0D9488]"
            style={inputStyle}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Experience Level
            </label>
            <select
              value={experienceLevel}
              onChange={(e) => setExperienceLevel(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
              style={inputStyle}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              <option value="Expert">Expert</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Preferred Mode
            </label>
            <select
              value={learningMode}
              onChange={(e) => setLearningMode(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
              style={inputStyle}
            >
              <option value="Online">Online</option>
              <option value="In-Person">In-Person</option>
              <option value="Both">Both</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
              Availability
            </label>
            <input
              type="text"
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              placeholder="Weekends & Evenings"
              className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
              style={inputStyle}
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
            Profile Image URL (optional)
          </label>
          <input
            type="url"
            value={profileImage}
            onChange={(e) => setProfileImage(e.target.value)}
            placeholder="https://..."
            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none"
            style={inputStyle}
          />
        </div>

        <div className="pt-2 flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="px-5 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer"
            style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0D9488] text-white text-sm font-semibold hover:bg-[#0F766E] transition-colors disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" /> {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
}
