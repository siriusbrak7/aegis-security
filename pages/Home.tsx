import React from 'react';
import { Button } from '../components/Button';
import { Shield, Eye, Activity, Users, Award, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
            alt="Security Control Center" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/90 to-brand-black/60"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center md:text-left">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Uncompromising <br/>
            <span className="text-brand-accent">Protection.</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
            Elite security solutions for those who cannot afford to take risks. 
            We provide precision, discretion, and peace of mind 24/7.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Link to="/contact">
              <Button variant="primary" size="lg" className="w-full sm:w-auto">Request a Quote</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Stats Bar */}
      <div className="bg-brand-accent w-full py-8 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-orange-700/30">
            <div>
              <p className="text-3xl font-bold text-white">15+</p>
              <p className="text-orange-100 text-sm uppercase tracking-wider mt-1">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-orange-100 text-sm uppercase tracking-wider mt-1">Trained Guards</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">24/7</p>
              <p className="text-orange-100 text-sm uppercase tracking-wider mt-1">Active Monitoring</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">100%</p>
              <p className="text-orange-100 text-sm uppercase tracking-wider mt-1">Client Retention</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Overview */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Comprehensive Security Solutions</h3>
            <p className="text-slate-400">Tailored protection strategies designed to meet the unique challenges of your environment, from corporate offices to remote construction sites.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Service 1 */}
            <div className="bg-brand-dark p-8 rounded-xl border border-slate-700 hover:border-brand-accent transition-colors group">
              <Shield className="w-12 h-12 text-slate-400 group-hover:text-brand-accent mb-6 transition-colors" />
              <h4 className="text-xl font-bold text-white mb-4">Physical Security</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">Highly trained armed and unarmed personnel for on-site protection, access control, and crowd management.</p>
              <Link to="/services" className="text-brand-accent font-medium text-sm flex items-center hover:text-white transition-colors">
                Explore Services <Activity className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Service 2 */}
            <div className="bg-brand-dark p-8 rounded-xl border border-slate-700 hover:border-brand-accent transition-colors group">
              <Eye className="w-12 h-12 text-slate-400 group-hover:text-brand-accent mb-6 transition-colors" />
              <h4 className="text-xl font-bold text-white mb-4">Surveillance & Monitoring</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">State-of-the-art CCTV systems and 24/7 remote monitoring centers ensuring rapid response to any incident.</p>
              <Link to="/services" className="text-brand-accent font-medium text-sm flex items-center hover:text-white transition-colors">
                Explore Services <Activity className="w-4 h-4 ml-2" />
              </Link>
            </div>

            {/* Service 3 */}
            <div className="bg-brand-dark p-8 rounded-xl border border-slate-700 hover:border-brand-accent transition-colors group">
              <Activity className="w-12 h-12 text-slate-400 group-hover:text-brand-accent mb-6 transition-colors" />
              <h4 className="text-xl font-bold text-white mb-4">Risk Consulting</h4>
              <p className="text-slate-400 mb-6 leading-relaxed">Strategic threat assessments and security audits to identify vulnerabilities before they become threats.</p>
              <Link to="/services" className="text-brand-accent font-medium text-sm flex items-center hover:text-white transition-colors">
                Explore Services <Activity className="w-4 h-4 ml-2" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-brand-accent font-bold tracking-widest uppercase text-sm mb-3">Why Aegis Prime</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-6">Built on Trust. <br/>Forged in Experience.</h3>
              <p className="text-slate-400 mb-8 leading-relaxed">
                We don't just provide guards; we provide a culture of safety. Our personnel undergo rigorous vetting and continuous training to ensure they meet the highest industry standards.
              </p>
              
              <ul className="space-y-6">
                {[
                  { icon: Award, title: "Certified Excellence", desc: "Fully licensed, bonded, and insured with ISO 9001 certification." },
                  { icon: Clock, title: "Rapid Response", desc: "Mobile patrol units capable of responding to alarms within minutes." },
                  { icon: Users, title: "Client-Centric", desc: "Customized security plans tailored to your specific operational needs." }
                ].map((item, i) => (
                  <li key={i} className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-slate-800 text-brand-accent border border-slate-700">
                        <item.icon className="w-6 h-6" />
                      </div>
                    </div>
                    <div className="ml-4">
                      <h4 className="text-lg font-medium text-white">{item.title}</h4>
                      <p className="mt-1 text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-brand-accent/20 rounded-xl blur-lg"></div>
              <img 
                src="https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=2000" 
                alt="Professional Security Guard" 
                className="relative rounded-xl shadow-2xl border border-slate-700 grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold text-white mb-16">Trusted by Industry Leaders</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-800/50 p-8 rounded-lg border border-slate-700">
              <div className="flex text-brand-accent mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
              </div>
              <p className="text-slate-300 italic mb-6">"Aegis Prime transformed our construction site security. Theft incidents dropped to zero within the first month. Their team is professional and incredibly alert."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center font-bold text-white">JD</div>
                <div className="ml-3">
                  <p className="text-white font-medium">John Doe</p>
                  <p className="text-slate-500 text-sm">Project Manager, Apex Construction</p>
                </div>
              </div>
            </div>
            <div className="bg-slate-800/50 p-8 rounded-lg border border-slate-700">
              <div className="flex text-brand-accent mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-xl">★</span>)}
              </div>
              <p className="text-slate-300 italic mb-6">"We rely on Aegis for our corporate headquarters. The discretion and professionalism of their officers fit perfectly with our company culture."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-slate-600 rounded-full flex items-center justify-center font-bold text-white">SA</div>
                <div className="ml-3">
                  <p className="text-white font-medium">Sarah Ames</p>
                  <p className="text-slate-500 text-sm">Director of Operations, TechGlobal</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-accent">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to secure your assets?</h2>
          <p className="text-orange-100 mb-8 text-lg">Contact us today for a free risk assessment and customized security proposal.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
             <Link to="/contact">
               <Button variant="secondary" size="lg" className="w-full sm:w-auto text-brand-black bg-white hover:bg-slate-100 border-none font-bold">
                Get Protected
              </Button>
            </Link>
            <Link to="/contact">
               <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white hover:text-brand-accent hover:bg-white">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};