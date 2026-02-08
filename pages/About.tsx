import React from 'react';
import { Shield, Target, Users, CheckCircle } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-black">
      
      {/* Header */}
      <div className="bg-slate-900 py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">About Aegis Prime</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            Founded on the principles of integrity, vigilance, and service. We are redefining the standard of private security.
          </p>
        </div>
      </div>

      {/* Mission & Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="bg-brand-dark p-10 rounded-2xl border border-slate-700">
              <Target className="w-12 h-12 text-brand-accent mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Our Mission</h2>
              <p className="text-slate-300 leading-relaxed">
                To provide unmatched security solutions that empower our clients to operate with confidence. We strive to be the invisible shield that protects people, property, and assets through proactive risk management and professional excellence.
              </p>
            </div>
            <div className="bg-brand-dark p-10 rounded-2xl border border-slate-700">
              <Shield className="w-12 h-12 text-brand-accent mb-6" />
              <h2 className="text-2xl font-bold text-white mb-4">Our Vision</h2>
              <p className="text-slate-300 leading-relaxed">
                To be the most trusted security partner globally, recognized for our innovative approach to safety, our rigorous training standards, and our unwavering commitment to ethical conduct.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership / Team (Abstract) */}
      <section className="py-20 bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-white mb-4">Command Structure</h2>
            <p className="text-slate-400">Led by veterans from military and law enforcement backgrounds.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Robert Vance", role: "Chief Executive Officer", bio: "Former Special Forces operative with 20 years of private security consulting experience." },
              { name: "Elena Rodriguez", role: "Director of Operations", bio: "15-year Law Enforcement veteran specializing in crisis management and tactical response." },
              { name: "Marcus Thorne", role: "Head of Risk Assessment", bio: "Certified Protection Professional (CPP) and expert in electronic surveillance systems." },
            ].map((leader, i) => (
              <div key={i} className="bg-brand-black p-6 rounded-xl border border-slate-800 hover:border-brand-accent transition-colors text-center">
                <div className="w-24 h-24 bg-slate-800 rounded-full mx-auto mb-6 flex items-center justify-center text-slate-500">
                    <Users className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{leader.name}</h3>
                <p className="text-brand-accent text-sm uppercase tracking-wider mb-4">{leader.role}</p>
                <p className="text-slate-400 text-sm">{leader.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div>
               <img 
                src="https://images.unsplash.com/photo-1599827699317-e88e89f89839?auto=format&fit=crop&q=80&w=1500" 
                alt="Security Training" 
                className="rounded-xl shadow-2xl grayscale"
               />
             </div>
             <div>
               <h2 className="text-3xl font-bold text-white mb-6">Rigorous Training Standards</h2>
               <p className="text-slate-300 mb-8">
                 Aegis Prime officers undergo a selection process more stringent than many municipal police departments. Only 1 in 20 applicants makes it through our vetting process.
               </p>
               <ul className="space-y-4">
                 {[
                   "Background checks (State & Federal)",
                   "Psychological screening & drug testing",
                   "Conflict de-escalation certification",
                   "Advanced first aid & CPR/AED",
                   "Fire safety & emergency evacuation"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center text-slate-300">
                     <CheckCircle className="w-5 h-5 text-brand-accent mr-3" />
                     {item}
                   </li>
                 ))}
               </ul>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};