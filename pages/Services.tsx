import React from 'react';
import { Shield,  Video, Lock, Truck, Users, FileText } from 'lucide-react';
import { Button } from '../components/Button';
import { Link } from 'react-router-dom';

export const Services: React.FC = () => {
  const services = [
    {
      icon: Shield,
      title: "Armed & Unarmed Guarding",
      desc: "Static and roving security personnel for physical protection.",
      features: ["Access control & visitor management", "Perimeter patrols", "Incident reporting & log keeping", "Uniformed or plain-clothes options"]
    },
    {
      icon: Truck,
      title: "Mobile Patrols",
      desc: "Cost-effective random or scheduled patrols for large properties.",
      features: ["GPS-tracked patrol vehicles", "Rapid alarm response", "Property locking/unlocking services", "Vandalism deterrence"]
    },
    {
      icon: Video,
      title: "CCTV & Remote Monitoring",
      desc: "24/7 virtual guarding via advanced camera systems.",
      features: ["AI-powered threat detection", "Remote voice-down capabilities", "License plate recognition", "System maintenance & installation"]
    },
    {
      icon: Users,
      title: "Event Security",
      desc: "Crowd control and VIP protection for gatherings of all sizes.",
      features: ["Guest screening & bag checks", "VIP close protection", "Crowd flow management", "Emergency evacuation planning"]
    },
    {
      icon: Lock,
      title: "Access Control Systems",
      desc: "Technological solutions to manage entry and exit.",
      features: ["Biometric scanners", "Keycard systems", "Gate automation", "Integration with HR databases"]
    },
    {
      icon: FileText,
      title: "Risk Assessment & Consulting",
      desc: "Expert analysis to identify vulnerabilities in your security posture.",
      features: ["Physical site surveys", "Policy & procedure development", "Threat modeling", "Security audit reports"]
    }
  ];

  return (
    <div className="pt-20 min-h-screen bg-brand-black">
       <div className="bg-slate-900 py-20 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">Our Services</h1>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto">
            A full spectrum of security capabilities tailored to your specific environment.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <div key={index} className="bg-brand-dark rounded-xl border border-slate-700 overflow-hidden hover:border-brand-accent transition-colors flex flex-col">
              <div className="p-8 flex-1">
                <div className="flex items-center mb-6">
                  <div className="p-3 bg-brand-black rounded-lg border border-slate-700 text-brand-accent mr-4">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{service.title}</h3>
                </div>
                <p className="text-slate-300 mb-6 text-lg">{service.desc}</p>
                <ul className="space-y-3">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start text-slate-400 text-sm">
                      <div className="w-1.5 h-1.5 bg-brand-accent rounded-full mt-2 mr-3 shrink-0"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-800 p-6 border-t border-slate-700">
                <Link to="/contact">
                  <Button variant="outline" className="w-full">Request Quote</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};