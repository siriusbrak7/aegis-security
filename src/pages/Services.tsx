import React from 'react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Executive Protection',
    description: 'Our close-protection officers are handpicked from elite military and law-enforcement backgrounds. We provide discreet, around-the-clock protection for executives, dignitaries, celebrities, and high-net-worth individuals.',
    features: ['Advance route planning', 'Threat intelligence briefings', 'Armed & unarmed options', 'Global deployment'],
    icon: '🛡️',
  },
  {
    title: 'Corporate Security',
    description: 'End-to-end security programs designed for the modern enterprise. From lobby access control to full-campus lockdown protocols, we keep your people, data, and assets safe.',
    features: ['Access control systems', 'Security audits', 'On-site guard teams', 'Workplace violence prevention'],
    icon: '🏢',
  },
  {
    title: 'Event Security',
    description: 'Whether it is a private gala or a 50,000-seat arena, our event division delivers crowd management, perimeter security, and VIP protection with military precision.',
    features: ['Crowd management', 'Perimeter control', 'VIP escort details', 'Emergency evacuation plans'],
    icon: '📋',
  },
  {
    title: 'Residential Security',
    description: 'Protect your home and family with layered security solutions including 24/7 patrols, alarm monitoring, safe-room design, and live guard services.',
    features: ['24/7 patrol officers', 'CCTV & alarm integration', 'Safe-room consultation', 'Gated community programs'],
    icon: '🏠',
  },
  {
    title: 'Risk Assessment & Consulting',
    description: 'Our intelligence analysts identify vulnerabilities before they become threats. We deliver actionable reports and custom security frameworks for any environment.',
    features: ['Threat modeling', 'Vulnerability analysis', 'Travel risk advisories', 'Custom security plans'],
    icon: '📊',
  },
  {
    title: 'Surveillance & Monitoring',
    description: 'State-of-the-art monitoring operations powered by AI-assisted camera systems, drone reconnaissance, and a 24/7 command center staffed by trained operators.',
    features: ['24/7 command center', 'AI-assisted analytics', 'Drone reconnaissance', 'Live incident reporting'],
    icon: '📡',
  },
];

const Services: React.FC = () => {
  return (
    <div>

      {/* Header */}
      <section className="pt-32 pb-16 bg-gradient-to-b from-brand-dark to-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-brand-accent font-semibold text-sm tracking-[0.3em] uppercase mb-3">What We Offer</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white mb-4">Our Services</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            From executive protection to full-scale surveillance operations, Aegis Prime provides security solutions built on experience, precision, and trust.
          </p>
        </div>
      </section>

      {/* Service Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-brand-dark border border-slate-800 rounded-2xl p-8 hover:border-brand-accent/40 transition-colors duration-300 group"
            >
              <div className="flex items-start gap-5">
                <span className="text-4xl shrink-0">{service.icon}</span>
                <div>
                  <h3 className="text-white text-xl font-semibold mb-3 group-hover:text-brand-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5">{service.description}</p>
                  <div className="grid grid-cols-2 gap-2">
                    {service.features.map((f) => (
                      <span key={f} className="text-xs text-slate-500 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-accent inline-block"></span>
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="bg-brand-dark border-y border-slate-800">
        <div className="max-w-5xl mx-auto px-4 py-20">
          <div className="text-center mb-14">
            <p className="text-brand-accent font-semibold text-sm tracking-[0.2em] uppercase mb-3">How It Works</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">Our Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 text-center">
            {[
              { step: '01', title: 'Consultation', text: 'We listen to your needs and evaluate your current security posture.' },
              { step: '02', title: 'Custom Plan', text: 'Our analysts build a tailored security framework and deployment strategy.' },
              { step: '03', title: 'Deployment', text: 'Trained operatives are deployed and monitored through our command center.' },
            ].map((item) => (
              <div key={item.step}>
                <span className="text-5xl font-extrabold text-brand-accent/20">{item.step}</span>
                <h3 className="text-white text-lg font-semibold mt-2 mb-2">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl font-bold text-white mb-4">Need a Custom Solution?</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">
          Every client is unique. Reach out and our team will design a security package that fits your exact requirements.
        </p>
        <Link
          to="/contact"
          className="inline-block bg-brand-accent hover:bg-brand-accentHover text-white font-semibold px-10 py-4 rounded-lg transition-colors text-sm tracking-wide"
        >
          REQUEST A CONSULTATION
        </Link>
      </section>

    </div>
  );
};

export default Services;
