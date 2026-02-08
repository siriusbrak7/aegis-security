import React from 'react';
import { Shield, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-black border-t border-slate-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <Shield className="w-8 h-8 text-brand-accent" />
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-wide leading-none">AEGIS PRIME</span>
                <span className="text-[10px] text-brand-accent uppercase tracking-[0.2em] leading-none">
                  Security Systems
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              Establishing the gold standard in private security. We provide
              elite protection services for those who demand reliability,
              discretion, and peace of mind.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Navigation</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Risk Assessment', path: '/services' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-slate-400 hover:text-brand-accent transition-colors text-sm flex items-center group"
                  >
                    <ArrowRight className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-all -ml-5 group-hover:ml-0" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Services</h3>
            <ul className="space-y-3">
              {[
                'Armed Security',
                'Mobile Patrols',
                'CCTV Monitoring',
                'Event Protection',
                'Corporate Security',
                'Consulting',
              ].map((item) => (
                <li key={item}>
                  <span className="text-slate-400 text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start text-slate-400 text-sm">
                <MapPin className="w-5 h-5 mr-3 text-brand-accent shrink-0" />
                <span>
                  1200 Security Blvd, Suite 400
                  <br />
                  Metropolis, NY 10012
                </span>
              </li>
              <li className="flex items-center text-slate-400 text-sm">
                <Phone className="w-5 h-5 mr-3 text-brand-accent shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center text-slate-400 text-sm">
                <Mail className="w-5 h-5 mr-3 text-brand-accent shrink-0" />
                <span>contact@aegisprime.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Aegis Prime Security. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Licensing</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
