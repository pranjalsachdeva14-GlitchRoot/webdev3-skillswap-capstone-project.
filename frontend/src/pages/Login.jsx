import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeftRight,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Moon,
  Sparkles,
  Sun,
  UserCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Login() {
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || '/dashboard';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !password) {
      setError('Please enter both your email and password.');
      return;
    }
    setLoading(true);
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  const fillDemo = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setError('');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row" style={{ backgroundColor: 'var(--bg-primary)' }}>
      {/* LEFT PANEL: Unique Interactive Skill-Swap Showcase */}
      <div className="lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#172033] via-[#042F2E] to-[#134E4A] text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between">
        {/* Decorative background glows */}
        <div className="absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#0D9488]/30 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-[#10B981]/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-bold tracking-tight">SkillSwap</span>
          </Link>
          <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/10 border border-white/15 text-teal-200">
            Learn Together. Grow Together.
          </span>
        </div>

        {/* Interactive Live Match Card */}
        <div className="relative z-10 my-10 lg:my-0">
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-4">
            Welcome back to your{' '}
            <span className="text-[#5EEAD4]">peer learning</span> hub.
          </h2>
          <p className="text-teal-200/90 text-sm sm:text-base max-w-md mb-8">
            Pick up right where you left off — check your skill matches, chat with exchange partners, and join upcoming sessions.
          </p>

          <div className="rounded-2xl bg-white/10 backdrop-blur-lg border border-white/15 p-5 max-w-md shadow-2xl">
            <div className="flex items-center justify-between text-xs text-teal-200 mb-4">
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                <CheckCircle2 className="w-3.5 h-3.5" /> 95% Mutual Match
              </span>
              <span>Zero Money · 100% Skill Trade</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <div className="flex-1 p-3 rounded-xl bg-white/10 border border-white/10">
                <div className="text-[11px] uppercase tracking-wider text-teal-200">You Teach</div>
                <div className="text-sm font-bold mt-0.5">Python &amp; APIs</div>
              </div>
              <div className="w-9 h-9 rounded-full bg-[#0D9488] flex items-center justify-center shrink-0 shadow-lg">
                <ArrowLeftRight className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 p-3 rounded-xl bg-white/10 border border-white/10 text-right">
                <div className="text-[11px] uppercase tracking-wider text-teal-200">You Learn</div>
                <div className="text-sm font-bold mt-0.5">Figma UI/UX</div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center gap-6 text-xs text-teal-200/80">
          <span>500+ Active Students</span>
          <span>•</span>
          <span>12+ Skill Categories</span>
          <span>•</span>
          <span>Real-time Chat</span>
        </div>
      </div>

      {/* RIGHT PANEL: Clean Login Form + Theme Switcher */}
      <div className="lg:w-1/2 flex flex-col justify-center items-center p-6 sm:p-12 relative">
        {/* Top-right Theme Toggle */}
        <div className="absolute top-6 right-6 flex items-center gap-3">
          <button
            onClick={toggleTheme}
            type="button"
            aria-label="Toggle theme"
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors hover:border-[#0D9488]"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
              color: 'var(--text-primary)',
            }}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="w-4 h-4 text-amber-400" /> Light
              </>
            ) : (
              <>
                <Moon className="w-4 h-4 text-[#0D9488]" /> Dark
              </>
            )}
          </button>
        </div>

        <div className="w-full max-w-md">
          <div className="mb-8">
            <h1 className="text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Sign in to SkillSwap
            </h1>
            <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              Enter your credentials to access your dashboard and matches.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-sm font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-primary)' }}>
                Email address
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-secondary)' }}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@university.edu"
                  required
                  className="w-full pl-10 pr-4 py-3 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-all"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  Password
                </label>
                <Link to="/register" className="text-xs font-semibold text-[#0D9488] hover:underline">
                  Need an account?
                </Link>
              </div>
              <div className="relative">
                <Lock
                  className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-secondary)' }}
                />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-10 pr-11 py-3 rounded-xl border text-sm outline-none focus:ring-2 focus:ring-[#0D9488]/40 focus:border-[#0D9488] transition-all"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                    color: 'var(--text-primary)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--text-secondary)' }}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-sm cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-[#0D9488] focus:ring-[#0D9488]"
                />
                <span style={{ color: 'var(--text-secondary)' }}>Remember me</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] transition-all shadow-md disabled:opacity-60 cursor-pointer"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          {/* Quick Demo Credentials Helper */}
          <div
            className="mt-6 p-4 rounded-xl border"
            style={{
              backgroundColor: 'var(--bg-card)',
              borderColor: 'var(--border)',
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold mb-2.5" style={{ color: 'var(--text-secondary)' }}>
              <UserCheck className="w-3.5 h-3.5 text-[#0D9488]" />
              Quick Fill Seeded Demo Accounts
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fillDemo('aarav@skillswap.com', 'Password123!')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0D9488]/10 text-[#0D9488] hover:bg-[#0D9488]/20 transition-colors cursor-pointer"
              >
                Student (Aarav)
              </button>
              <button
                type="button"
                onClick={() => fillDemo('priya@skillswap.com', 'Password123!')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#10B981]/10 text-[#10B981] hover:bg-[#10B981]/20 transition-colors cursor-pointer"
              >
                Designer (Priya)
              </button>
              <button
                type="button"
                onClick={() => fillDemo('admin@skillswap.com', 'Admin123!')}
                className="px-3 py-1.5 rounded-lg text-xs font-medium bg-amber-500/10 text-amber-500 hover:bg-amber-500/20 transition-colors cursor-pointer"
              >
                Admin
              </button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
            Don&apos;t have an account?{' '}
            <Link to="/register" className="font-semibold text-[#0D9488] hover:underline">
              Create one free
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
