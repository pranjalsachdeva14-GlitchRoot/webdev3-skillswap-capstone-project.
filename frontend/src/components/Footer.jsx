import { Link } from 'react-router-dom';
import { Github, Mail, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="border-t transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#06B6D4] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                Skill<span className="text-[#0D9488]">Swap</span>
              </span>
            </Link>
            <p className="text-sm max-w-md leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Learn Together. Grow Together. A peer-to-peer skill exchange community where students and creators teach what they know and learn what they love — without spending a single rupee.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Platform
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li>
                <Link to="/explore" className="hover:text-[#0D9488] transition-colors">
                  Explore Skills
                </Link>
              </li>
              <li>
                <Link to="/find-matches" className="hover:text-[#0D9488] transition-colors">
                  Find Matches
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#0D9488] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-[#0D9488] transition-colors">
                  Get Started
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>
              Connect
            </h4>
            <ul className="space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#0D9488]" />
                <span>support@skillswap.edu</span>
              </li>
              <li className="flex items-center gap-2">
                <Github className="w-4 h-4 text-[#0D9488]" />
                <span>Open Source Capstone</span>
              </li>
            </ul>
          </div>
        </div>

        <div
          className="mt-10 pt-6 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
        >
          <p>© {new Date().getFullYear()} SkillSwap. Built for collaborative peer-to-peer learning.</p>
          <p>Learn Together. Grow Together.</p>
        </div>
      </div>
    </footer>
  );
}
