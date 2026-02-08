import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Shield, Menu, X, PhoneCall } from 'lucide-react';
import { Button } from './Button';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-black/90 backdrop-blur-md border-b border-slate-800 shadow-lg' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <NavLink to="/" className="flex items-center space-x-2 group">
            <Shield className="w-8 h-8 text-brand-accent transition-transform group-hover:scale-110" />
            <div className="flex flex-col">
              <span className="text-xl font-bold text-white tracking-wide leading-none">AEGIS PRIME</span>
              <span className="text-[10px] text-brand-accent uppercase tracking-[0.2em] leading-none">Security Systems</span>
            </div>
          </NavLink>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) => 
                  `text-sm font-medium transition-colors duration-200 ${isActive ? 'text-brand-accent' : 'text-slate-300 hover:text-white'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Button variant="outline" size="sm" onClick={() => window.location.href='#/contact'}>
              Get a Quote
            </Button>
            <Button variant="emergency" size="sm" leftIcon={<PhoneCall className="w-4 h-4"/>} onClick={() => window.location.href='tel:911'}>
              Emergency
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-300 hover:text-white focus:outline-none">
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-brand-dark border-t border-slate-700">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `block px-3 py-3 rounded-md text-base font-medium ${isActive ? 'bg-slate-800 text-brand-accent' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <div className="pt-4 grid grid-cols-2 gap-4">
               <Button variant="outline" size="sm" onClick={() => window.location.href='#/contact'}>
                Get Quote
              </Button>
               <Button variant="emergency" size="sm" onClick={() => window.location.href='tel:911'}>
                Emergency
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};