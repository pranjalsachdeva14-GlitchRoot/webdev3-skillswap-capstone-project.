import { Sparkles } from 'lucide-react';

export default function LoadingSpinner({ message = 'Loading SkillSwap...' }) {
  return (
    <div
      className="min-h-[60vh] flex flex-col items-center justify-center gap-4"
      style={{ color: 'var(--text-primary)' }}
    >
      <div className="relative">
        <div className="w-12 h-12 rounded-full border-4 border-[var(--border)] border-t-[#0D9488] animate-spin" />
        <Sparkles className="w-5 h-5 text-[#0D9488] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      </div>
      <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
        {message}
      </p>
    </div>
  );
}
