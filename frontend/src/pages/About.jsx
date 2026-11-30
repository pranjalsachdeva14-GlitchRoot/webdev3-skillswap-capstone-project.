import { Heart, Shield, Sparkles, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function About() {
  const values = [
    {
      icon: Users,
      title: 'Peer-Powered Learning',
      desc: 'Every student has something valuable to teach and something exciting to learn.',
    },
    {
      icon: Heart,
      title: 'Accessible to Everyone',
      desc: 'Knowledge should never be gated behind expensive course paywalls.',
    },
    {
      icon: Shield,
      title: 'Safe & Verified Community',
      desc: 'Built-in reporting, reviews, and moderation keep exchanges constructive and respectful.',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <Navbar />
      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0D9488]/10 text-[#0D9488] text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" /> About SkillSwap
          </div>
          <h1 className="text-4xl font-extrabold" style={{ color: 'var(--text-primary)' }}>
            Learn Together. Grow Together.
          </h1>
          <p className="mt-4 text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            SkillSwap was built to solve a simple problem: students want practical, personalized mentorship, and millions of peers already have the skills to help — they just need a structured place to connect.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="p-6 rounded-2xl border shadow-sm"
                style={{
                  backgroundColor: 'var(--bg-card)',
                  borderColor: 'var(--border)',
                }}
              >
                <div className="w-11 h-11 rounded-xl bg-[#0D9488]/10 text-[#0D9488] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
                  {v.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {v.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div
          className="p-8 rounded-2xl border text-center"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border)',
          }}
        >
          <h2 className="text-2xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>
            Built as a Full-Stack MERN Capstone
          </h2>
          <p className="text-sm max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)' }}>
            Powered by React, Vite, Tailwind CSS, Node.js, Express, MongoDB, and Socket.IO for real-time peer-to-peer collaboration.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
