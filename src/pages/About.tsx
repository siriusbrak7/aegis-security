import React from 'react';
import { Link } from 'react-router-dom';

const values = [
  {
    title: 'Reliability',
    description: 'When you engage Aegis Prime, you get a team that shows up on time, every time, and never cuts corners. Our operational uptime speaks for itself.',
    icon: '⏱️',
  },
  {
    title: 'Discretion',
    description: 'Our operatives blend seamlessly into any environment. We protect without drawing attention, because true security should be invisible.',
    icon: '🤫',
  },
  {
    title: 'Excellence',
    description: 'Every team member undergoes rigorous selection, advanced training, and continuous evaluation. We hire the top 3% of applicants.',
    icon: '🎖️',
  },
  {
    title: 'Integrity',
    description: 'We operate under a strict ethical code. Full transparency in billing, reporting, and communication is non-negotiable.',
    icon: '⚖️',
  },
];

const milestones = [
  { year: '2010', text: 'Aegis Prime founded by former Special Operations veterans in Washington, D.C.' },
  { year: '2013', text: 'Expanded into corporate security, signing our first Fortune 500 client.' },
  { year: '2016', text: 'Opened our 24/7 National Command Center with AI-assisted monitoring.' },
  { year: '2019', text: 'International expansion with offices in London, Dubai, and Singapore.' },
  { year: '2023', text: 'Surpassed 2,400 active client relationships across 18 countries.' },
];

const About: React.FC = () => {
  return (
    <div>

      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-brand-dark to-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-accent font-semibold text-sm tracking-[0.3em] uppercase mb-3">Who We Are</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">About Aegis Prime</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Founded by veterans. Driven by mission. Trusted by thousands.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-5">Our Story</h2>
            <p className="text-slate-400 leading-relaxed mb-4">
              Aegis Prime Security was born from a simple belief: everyone deserves access to world-class protection. Our founders, a team of decorated Special Operations veterans and intelligence professionals, saw a gap between commodity guard services and true protective excellence.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              Starting with a single executive-protection detail in 2010, we have grown into a global security firm with over 350 operatives, a state-of-the-art command center, and clients spanning Fortune 500 companies, government agencies, and private families.
            </p>
            <p className="text-slate-400 leading-relaxed">
              Today, Aegis Prime is synonymous with quiet professionalism. We do not just respond to threats; we anticipate and neutralize them before they materialize.
            </p>
          </div>
          <div className="bg-brand-dark border border-slate-800 rounded-2xl p-8">
            <h3 className="text-white font-semibold text-lg mb-6">Company Milestones</h3>
            <div className="space-y-6">
              {milestones.map((m) => (
                <div key={m.year} className="flex gap-4">
                  <span className="text-brand-accent font-bold text-sm whitespace-nowrap pt-0.5">{m.year}</span>
                  <span className="text-slate-400 text-sm leading-relaxed">{m.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-dark border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center mb-14">
            <p className="text-brand-accent font-semibold text-sm tracking-[0.2em] uppercase mb-3">What Drives Us</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((v) => (
              <div key={v.title} className="text-center p-6">
                <span className="text-4xl mb-4 block">{v.icon}</span>
                <h3 className="text-white text-lg font-semibold mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-14">
          <p className="text-brand-accent font-semibold text-sm tracking-[0.2em] uppercase mb-3">Leadership</p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">Meet the Team</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {[
            { name: 'James Mercer', role: 'Founder & CEO', bio: '22-year Special Operations veteran. Former DOD security advisor.' },
            { name: 'Sarah Chen', role: 'Director of Operations', bio: 'Ex-Secret Service. Managed protection details for three heads of state.' },
            { name: 'David Okoro', role: 'Head of Intelligence', bio: 'Former NSA analyst. Specialist in threat assessment and cyber-defense.' },
          ].map((member) => (
            <div key={member.name} className="bg-brand-dark border border-slate-800 rounded-2xl p-8 text-center hover:border-brand-accent/40 transition-colors">
              <div className="w-20 h-20 bg-slate-700 rounded-full mx-auto mb-5 flex items-center justify-center">
                <span className="text-slate-400 text-2xl font-bold">{member.name.split(' ').map(n => n[0]).join('')}</span>
              </div>
              <h3 className="text-white font-semibold text-lg">{member.name}</h3>
              <p className="text-brand-accent text-sm mb-3">{member.role}</p>
              <p className="text-slate-400 text-sm leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-brand-accent/10 to-brand-dark border-y border-slate-800">
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Join the Aegis Prime Family</h2>
          <p className="text-slate-400 mb-8 max-w-xl mx-auto">
            Whether you need protection or want to be part of our elite team, we would love to hear from you.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-brand-accent hover:bg-brand-accentHover text-white font-semibold px-10 py-4 rounded-lg transition-colors text-sm tracking-wide"
          >
            GET IN TOUCH
          </Link>
        </div>
      </section>

    </div>
  );
};

export default About;
