import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate, Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Heart, Shield, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-slate-900 text-slate-300 rounded-3xl mt-24 mb-6 mx-4 sm:mx-6 lg:mx-8 shadow-2xl overflow-hidden border border-slate-800">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-12 border-b border-slate-800">
          
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
              <img className="h-10 w-auto filter brightness-200" src={assets.logo} alt="Doctor App Logo" />
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Connecting patients with world-class healthcare professionals. Book instant online consultations and clinic appointments with complete peace of mind.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800 border border-slate-700 text-xs font-medium text-emerald-400">
                <Shield className="w-3.5 h-3.5 text-emerald-400" />
                <span>HIPAA Compliant & Secure</span>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-base font-bold text-white tracking-wider uppercase">Company</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
                  <span>Home</span>
                </Link>
              </li>
              <li>
                <Link to="/doctors" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
                  <span>All Doctors</span>
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
                  <span>About Us</span>
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="hover:text-indigo-400 transition-colors inline-flex items-center gap-1">
                  <span>Contact & Support</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="text-base font-bold text-white tracking-wider uppercase">Get In Touch</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-3 text-slate-300">
                <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 border border-slate-700">
                  <Phone className="w-4 h-4" />
                </div>
                <span className="font-semibold">+91 9525302740</span>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 border border-slate-700">
                  <Mail className="w-4 h-4" />
                </div>
                <span className="font-semibold">adarshkumar716@gmail.com</span>
              </li>
              <li className="flex items-center gap-3 text-slate-300">
                <div className="p-2 rounded-lg bg-slate-800 text-indigo-400 border border-slate-700">
                  <MapPin className="w-4 h-4" />
                </div>
                <span className="text-slate-400 text-xs">Healthcare Plaza, Tech Hub City</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} Doctapp — All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for better digital healthcare</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
