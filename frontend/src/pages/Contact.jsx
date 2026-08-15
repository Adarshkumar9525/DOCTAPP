import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Briefcase, Sparkles, Building2, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12 max-w-5xl mx-auto"
    >
      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wider">
          <Phone className="w-3.5 h-3.5" />
          <span>Contact & Support</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Get In Touch With Us
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Have questions or need assistance with your medical appointments? Our support team is here to help 24/7.
        </p>
      </div>

      {/* Main Office Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-5 relative">
          <img
            className="w-full h-auto rounded-3xl object-cover shadow-xl border border-slate-200"
            src={assets.contact_image}
            alt="Contact Office"
          />
        </div>

        <div className="md:col-span-7 space-y-8 text-left">
          
          {/* Office Address Info */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
              <Building2 className="w-5 h-5 text-indigo-600" />
              Corporate Headquarters
            </h2>

            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-start gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                <MapPin className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-slate-800">Harihar pur lal garh , bihar 841434</p>
                  <p className="text-xs text-slate-500">near kalimandir in front of khedaru hotel</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <Phone className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase">Telephone</p>
                    <p className="text-xs font-bold text-slate-800">9525302740</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <Mail className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                  <div>
                    <p className="text-[11px] font-bold text-slate-400 uppercase">Support Email</p>
                    <p className="text-xs font-bold text-slate-800">adarshkumar716@gmail.com</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Careers Callout */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white space-y-3 shadow-lg">
            <div className="flex items-center gap-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              <span>Careers At Doctapp</span>
            </div>
            <h3 className="text-lg font-bold text-white">Join Our Growing Healthcare Team</h3>
            <p className="text-indigo-200/80 text-xs leading-relaxed">
              We are constantly seeking talented engineers, designers, and medical advisors to revolutionize healthcare access worldwide.
            </p>
            <button className="bg-white text-slate-900 hover:bg-slate-100 font-bold text-xs px-6 py-2.5 rounded-full inline-flex items-center gap-2 transition-all">
              <span>Explore Open Positions</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </motion.div>
  );
};
