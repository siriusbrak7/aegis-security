import React, { useState } from 'react';
import { Button } from '../components/Button';
import { MapPin, Phone, Mail, AlertTriangle, Shield } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'General Inquiry',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: '', email: '', phone: '', service: 'General Inquiry', message: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="pt-20 min-h-screen bg-brand-black">
      {/* Emergency Banner */}
      <div className="bg-red-900/30 border-b border-red-900/50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-center text-red-200 text-sm font-medium animate-pulse">
          <AlertTriangle className="w-4 h-4 mr-2" />
          For immediate emergency assistance, please call 911 or our 24/7 Command Center at +1 (555) 911-0000
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Info */}
          <div>
            <h1 className="text-4xl font-bold text-white mb-6">Get in Touch</h1>
            <p className="text-slate-400 mb-10 text-lg">
              Whether you need a security audit, a long-term contract, or event protection, our team is ready to deploy.
            </p>

            <div className="space-y-8">
              <div className="flex items-start">
                <MapPin className="w-6 h-6 text-brand-accent mt-1 mr-4" />
                <div>
                  <h3 className="text-white font-semibold">Headquarters</h3>
                  <p className="text-slate-400 mt-1">1200 Security Blvd, Suite 400<br />Metropolis, NY 10012</p>
                </div>
              </div>

              <div className="flex items-start">
                <Phone className="w-6 h-6 text-brand-accent mt-1 mr-4" />
                <div>
                  <h3 className="text-white font-semibold">Phone</h3>
                  <p className="text-slate-400 mt-1">General: +1 (555) 123-4567</p>
                  <p className="text-red-400 mt-1 font-bold">Emergency: +1 (555) 911-0000</p>
                </div>
              </div>

              <div className="flex items-start">
                <Mail className="w-6 h-6 text-brand-accent mt-1 mr-4" />
                <div>
                  <h3 className="text-white font-semibold">Email</h3>
                  <p className="text-slate-400 mt-1">contact@aegisprime.com</p>
                  <p className="text-slate-400">careers@aegisprime.com</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="mt-12 w-full h-64 bg-slate-800 rounded-xl border border-slate-700 flex items-center justify-center relative overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000" 
                 alt="Map" 
                 className="absolute inset-0 w-full h-full object-cover opacity-50 grayscale group-hover:grayscale-0 transition-all duration-500"
               />
               <div className="relative z-10 bg-brand-black/80 px-4 py-2 rounded text-slate-300 text-sm">
                 Interactive Map Module
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="bg-brand-dark p-8 md:p-10 rounded-2xl border border-slate-700 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6">Request a Proposal</h2>
            
            {isSent ? (
               <div className="bg-green-900/20 border border-green-800 rounded-lg p-6 text-center">
                 <div className="w-16 h-16 bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                   <Shield className="w-8 h-8 text-green-400" />
                 </div>
                 <h3 className="text-white font-bold text-xl mb-2">Message Received</h3>
                 <p className="text-slate-300">Our dispatch team will review your inquiry and contact you within 2 hours.</p>
                 <Button variant="outline" className="mt-6" onClick={() => setIsSent(false)}>Send Another</Button>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                    <input 
                      type="text" 
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all"
                      placeholder="John Smith"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                    <input 
                      type="tel" 
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all"
                      placeholder="(555) 123-4567"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all"
                    placeholder="john@company.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Service Needed</label>
                  <select 
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all appearance-none"
                  >
                    <option>General Inquiry</option>
                    <option>Armed Security Guard</option>
                    <option>Mobile Patrol</option>
                    <option>Event Security</option>
                    <option>CCTV Monitoring</option>
                    <option>Risk Consulting</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                  <textarea 
                    rows={4} 
                    name="message"
                    required
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-brand-accent focus:border-transparent outline-none transition-all resize-none"
                    placeholder="Tell us about your security needs..."
                  ></textarea>
                </div>

                <Button type="submit" variant="primary" className="w-full" size="lg" isLoading={isSubmitting}>
                  Submit Request
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};