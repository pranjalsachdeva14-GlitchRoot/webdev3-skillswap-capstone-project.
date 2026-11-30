import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Briefcase,
  Camera,
  ChevronDown,
  Code2,
  Film,
  Globe,
  Languages,
  Megaphone,
  Music,
  Palette,
  PenTool,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Zap,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const categories = [
  { name: 'Programming', count: 140, icon: Code2, color: 'text-indigo-500 bg-indigo-500/10' },
  { name: 'Web Development', count: 118, icon: Globe, color: 'text-sky-500 bg-sky-500/10' },
  { name: 'Graphic Design', count: 95, icon: Palette, color: 'text-pink-500 bg-pink-500/10' },
  { name: 'UI/UX Design', count: 84, icon: PenTool, color: 'text-violet-500 bg-violet-500/10' },
  { name: 'Photography', count: 62, icon: Camera, color: 'text-amber-500 bg-amber-500/10' },
  { name: 'Video Editing', count: 71, icon: Film, color: 'text-rose-500 bg-rose-500/10' },
  { name: 'Languages', count: 89, icon: Languages, color: 'text-emerald-500 bg-emerald-500/10' },
  { name: 'Music', count: 54, icon: Music, color: 'text-purple-500 bg-purple-500/10' },
  { name: 'Digital Marketing', count: 77, icon: Megaphone, color: 'text-orange-500 bg-orange-500/10' },
  { name: 'Business', count: 63, icon: Briefcase, color: 'text-teal-500 bg-teal-500/10' },
  { name: 'Data Science', count: 92, icon: BarChart3, color: 'text-cyan-500 bg-cyan-500/10' },
  { name: 'Cybersecurity', count: 48, icon: ShieldCheck, color: 'text-red-500 bg-red-500/10' },
];

const steps = [
  {
    num: '01',
    title: 'Create Your Profile',
    desc: 'Sign up in seconds and tell the community about your background and availability.',
  },
  {
    num: '02',
    title: 'List Your Skills',
    desc: 'Add skills you can teach and skills you want to learn across 12+ categories.',
  },
  {
    num: '03',
    title: 'Find Mutual Matches',
    desc: 'Our smart matching engine pairs you with peers whose skills complement yours.',
  },
  {
    num: '04',
    title: 'Learn & Grow Together',
    desc: 'Chat in real time, schedule 1-on-1 sessions, and exchange knowledge for free.',
  },
];

const featuredTeachers = [
  {
    name: 'Aarav Sharma',
    institution: 'IIT Delhi',
    teaches: ['Python', 'Node.js'],
    learns: 'Figma',
    rating: 4.9,
    exchanges: 14,
  },
  {
    name: 'Priya Patel',
    institution: 'NID Ahmedabad',
    teaches: ['Figma', 'UI/UX Design'],
    learns: 'React',
    rating: 4.9,
    exchanges: 18,
  },
  {
    name: 'Vikram Singh',
    institution: 'IIIT Hyderabad',
    teaches: ['Cybersecurity', 'Linux'],
    learns: 'Guitar',
    rating: 4.8,
    exchanges: 11,
  },
];

const testimonials = [
  {
    name: 'Rohan Verma',
    role: 'B.Tech CSE, BITS Pilani',
    quote:
      'I taught React hooks to a design student and learned Figma auto-layout in return. Better than any paid course because we solved real doubts live.',
    rating: 5,
  },
  {
    name: 'Sneha Reddy',
    role: 'Marketing Fellow, Hyderabad',
    quote:
      'SkillSwap matched me with a filmmaker within minutes. We met twice a week online and I can now edit my own campaign reels!',
    rating: 5,
  },
  {
    name: 'Meera Nair',
    role: 'Music & CS Student',
    quote:
      'Teaching guitar while learning cybersecurity fundamentals has been the highlight of my semester. Zero fees, pure community.',
    rating: 5,
  },
];

const faqs = [
  {
    q: 'Is SkillSwap completely free to use?',
    a: 'Yes! SkillSwap is 100% money-free. You pay with your knowledge by teaching what you know in exchange for learning something new.',
  },
  {
    q: 'How does the skill matching algorithm work?',
    a: 'We find mutual matches: users who can teach at least one skill you want to learn AND want to learn at least one skill you can teach, ranked by compatibility score.',
  },
  {
    q: 'Can I learn online or in person?',
    a: 'Both! You can set your preferred learning mode (Online, In-Person, or Both) in your profile and schedule sessions with a meeting link or campus location.',
  },
  {
    q: 'What if I am a beginner?',
    a: 'Everyone starts somewhere. You can list skills at Beginner, Intermediate, Advanced, or Expert levels — even foundational skills like conversational languages or Excel are in high demand.',
  },
  {
    q: 'How do I communicate with my match?',
    a: 'Once an exchange request is accepted, you can chat in real time via SkillSwap Messages and book structured Learning Sessions.',
  },
];

export default function Home() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full bg-[#0D9488]/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-28 -left-28 w-96 h-96 rounded-full bg-[#10B981]/10 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="max-w-3xl mx-auto text-center">
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-xs font-semibold mb-6"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border)',
                color: '#0D9488',
              }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Peer-to-Peer Skill Exchange Platform
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]"
              style={{ color: 'var(--text-primary)' }}
            >
              Your skills are{' '}
              <span className="bg-gradient-to-r from-[#0D9488] to-[#06B6D4] bg-clip-text text-transparent">
                worth sharing.
              </span>
            </h1>

            <p
              className="mt-6 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto"
              style={{ color: 'var(--text-secondary)' }}
            >
              Learn something new. Teach what you know. Connect with people who believe in growing together — without spending a single rupee.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/register"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0D9488] text-white font-semibold hover:bg-[#0F766E] transition-all shadow-md hover:shadow-lg"
              >
                Start Swapping
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border font-semibold transition-all hover:border-[#0D9488]"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                  color: 'var(--text-primary)',
                }}
              >
                Explore Skills
              </Link>
            </div>
          </div>

          {/* Community proof points */}
          <section
            aria-label="SkillSwap community stats"
            className="mt-16 overflow-hidden rounded-[28px] border shadow-[0_24px_70px_-42px_rgba(13,148,136,0.5)]"
            style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border)' }}
          >
            <div className="flex flex-col gap-3 border-b px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8" style={{ borderColor: 'var(--border)' }}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#0D9488]">The SkillSwap community</p>
                <p className="mt-1 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Knowledge grows when it moves.</p>
              </div>
              <div className="inline-flex w-fit items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
                <Sparkles className="h-3.5 w-3.5 text-[#0D9488]" aria-hidden="true" />
                Peer powered
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px p-px md:grid-cols-4" style={{ backgroundColor: 'var(--border)' }}>
              {[
                { label: 'Active learners', value: '500+', note: 'Learning from one another', icon: Users },
                { label: 'Skills shared', value: '1,000+', note: 'Ideas put into practice', icon: Sparkles },
                { label: 'Completed swaps', value: '2,000+', note: 'Knowledge exchanged', icon: Zap },
                { label: 'Skill categories', value: '12+', note: 'Ways to start learning', icon: Globe },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div key={stat.label} className="group min-h-[176px] p-5 transition-colors sm:p-7" style={{ backgroundColor: 'var(--bg-card)' }}>
                    <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0D9488]/10 text-[#0D9488] transition-transform group-hover:-translate-y-0.5">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </div>
                    <div className="text-3xl font-extrabold tracking-tight text-[#0D9488] sm:text-4xl">{stat.value}</div>
                    <div className="mt-1 text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{stat.label}</div>
                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>{stat.note}</p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </section>

      {/* PLATFORM BENEFITS */}
      <section className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Why Students Love SkillSwap
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Built to solve expensive courses, one-way tutorials, and isolated learning.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Zap,
                title: 'Zero Cost, Pure Value',
                desc: 'Trade Python for Figma or Guitar for Spanish — no subscriptions, no course fees.',
              },
              {
                icon: Users,
                title: 'Smart Mutual Matching',
                desc: 'Automatically discover peers who want what you teach and teach what you want.',
              },
              {
                icon: ShieldCheck,
                title: 'Live Doubt Resolution',
                desc: 'Learn interactively via real-time chat and 1-on-1 scheduled sessions.',
              },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div
                  key={b.title}
                  className="p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className="w-11 h-11 rounded-xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                    {b.title}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {b.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              How SkillSwap Works
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Four simple steps from sign-up to your first live learning session.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s) => (
              <div
                key={s.num}
                className="p-6 rounded-2xl border relative transition-all hover:-translate-y-0.5 hover:shadow-md"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <span className="text-xs font-extrabold tracking-widest text-[#0D9488] bg-[#0D9488]/10 px-2.5 py-1 rounded-md">
                  STEP {s.num}
                </span>
                <h3 className="text-lg font-bold mt-4 mb-2" style={{ color: 'var(--text-primary)' }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR CATEGORIES */}
      <section className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
                Popular Skill Categories
              </h2>
              <p className="mt-2 text-base" style={{ color: 'var(--text-secondary)' }}>
                Explore 12 thriving categories taught by peers around the campus and world.
              </p>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:underline"
            >
              View all skills <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {categories.map((cat) => {
              const Icon = cat.icon;
              return (
                <Link
                  key={cat.name}
                  to={`/explore?category=${encodeURIComponent(cat.name)}`}
                  className="p-5 rounded-2xl border flex items-center gap-4 hover:border-[#0D9488] hover:shadow-md transition-all"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${cat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold truncate" style={{ color: 'var(--text-primary)' }}>
                      {cat.name}
                    </div>
                    <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {cat.count} skills
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED TEACHERS */}
      <section className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Featured Peer Mentors
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Meet active students sharing top-rated skills on SkillSwap.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredTeachers.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#0D9488] to-[#06B6D4] text-white font-bold flex items-center justify-center">
                      {t.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-base" style={{ color: 'var(--text-primary)' }}>
                        {t.name}
                      </h3>
                      <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        {t.institution}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-500" /> {t.rating}
                  </span>
                </div>

                <div className="space-y-2 text-xs">
                  <div>
                    <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Teaches:{' '}
                    </span>
                    <div className="inline-flex flex-wrap gap-1.5 mt-1">
                      {t.teaches.map((sk) => (
                        <span
                          key={sk}
                          className="px-2.5 py-0.5 rounded-full bg-[#10B981]/10 text-[#10B981] font-medium"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold" style={{ color: 'var(--text-secondary)' }}>
                      Wants to learn:{' '}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0D9488]/10 text-[#0D9488] font-medium">
                      {t.learns}
                    </span>
                  </div>
                </div>

                <div
                  className="mt-5 pt-4 border-t flex items-center justify-between text-xs"
                  style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
                >
                  <span>{t.exchanges} completed swaps</span>
                  <Link to="/register" className="font-semibold text-[#0D9488] hover:underline">
                    Connect →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Community Stories
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--text-secondary)' }}>
              Real outcomes from peer-to-peer skill exchanges.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((item) => (
              <div
                key={item.name}
                className="p-6 rounded-2xl border shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div>
                  <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                    {item.name}
                  </div>
                  <div className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                    {item.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold" style={{ color: 'var(--text-primary)' }}>
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border overflow-hidden"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: 'var(--border)',
                  }}
                >
                  <button
                    onClick={() => setOpenFaq(open ? -1 : idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-sm sm:text-base"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 shrink-0 transition-transform ${open ? 'rotate-180 text-[#0D9488]' : ''}`}
                    />
                  </button>
                  {open && (
                    <div
                      className="px-6 pb-4 text-sm leading-relaxed"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-[#0D9488] to-[#06B6D4] p-10 sm:p-14 text-center text-white shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold">Ready to Start Swapping Skills?</h2>
          <p className="mt-3 text-white/90 max-w-xl mx-auto text-base sm:text-lg">
            Join learners and mentors on SkillSwap today. Share what you know, master what you love.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              to="/register"
              className="px-8 py-3.5 rounded-xl bg-white text-[#0D9488] font-bold hover:bg-slate-100 transition-colors shadow-md"
            >
              Get Started Free
            </Link>
            <Link
              to="/login"
              className="px-8 py-3.5 rounded-xl border border-white/40 text-white font-semibold hover:bg-white/10 transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
