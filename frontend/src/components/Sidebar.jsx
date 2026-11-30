import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeftRight,
  Bell,
  BookOpen,
  Calendar,
  Compass,
  LayoutDashboard,
  MessageSquare,
  Settings,
  Shield,
  Sparkles,
  Star,
  User,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ mobileOpen, onClose }) {
  const { user, isAdmin } = useAuth();
  const location = useLocation();

  const items = [
    { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
    { label: 'My Profile', to: '/profile', icon: User },
    { label: 'My Skills', to: '/my-skills', icon: BookOpen },
    { label: 'Explore Skills', to: '/explore', icon: Compass },
    { label: 'Find Matches', to: '/find-matches', icon: Sparkles },
    { label: 'Exchange Requests', to: '/requests', icon: ArrowLeftRight },
    { label: 'Messages', to: '/messages', icon: MessageSquare },
    { label: 'Learning Sessions', to: '/sessions', icon: Calendar },
    { label: 'Reviews', to: '/reviews', icon: Star },
    { label: 'Notifications', to: '/notifications', icon: Bell },
    { label: 'Settings', to: '/settings', icon: Settings },
  ];

  const adminItems = [
    { label: 'Admin Dashboard', to: '/admin/dashboard', icon: Shield },
    { label: 'Manage Users', to: '/admin/users', icon: Users },
  ];

  const isActive = (path) => location.pathname === path;

  const content = (
    <div
      className="h-full flex flex-col border-r w-64 transition-colors duration-200"
      style={{
        backgroundColor: 'var(--bg-card)',
        borderColor: 'var(--border)',
      }}
    >
      {/* User Summary */}
      <div className="p-5 border-b flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0D9488] to-[#06B6D4] text-white font-bold flex items-center justify-center shrink-0 uppercase">
            {user?.fullName?.charAt(0) || 'U'}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>
              {user?.fullName}
            </p>
            <p className="text-xs truncate" style={{ color: 'var(--text-secondary)' }}>
              {user?.institution || user?.experienceLevel || 'Member'}
            </p>
          </div>
        </div>
        {onClose && (
          <button onClick={onClose} className="lg:hidden p-1 rounded-lg" style={{ color: 'var(--text-secondary)' }}>
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Nav Links */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.to);
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onClose}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                active
                  ? 'bg-[#0D9488] text-white shadow-sm'
                  : 'hover:bg-[#0D9488]/10'
              }`}
              style={!active ? { color: 'var(--text-secondary)' } : undefined}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        {isAdmin && (
          <div className="pt-4 mt-4 border-t space-y-1" style={{ borderColor: 'var(--border)' }}>
            <p
              className="px-3.5 pb-1 text-[11px] font-semibold uppercase tracking-wider"
              style={{ color: 'var(--text-secondary)' }}
            >
              Admin
            </p>
            {adminItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.to);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-[#0D9488] text-white shadow-sm'
                      : 'hover:bg-[#0D9488]/10'
                  }`}
                  style={!active ? { color: 'var(--text-secondary)' } : undefined}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>
        )}
      </nav>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block shrink-0">{content}</aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={onClose} />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
