import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, HeartHandshake, Sparkles, CheckCircle2, Award } from 'lucide-react';

export const About = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-12"
    >
      {/* Hero Header */}
      <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-sm text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>About Our Healthcare Platform</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Empowering Your Health & Well-being
        </h1>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          We bridge the gap between patients and certified doctors through intelligent, accessible, and secure digital healthcare solutions.
        </p>
      </div>

      {/* Main Feature Layout */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-8 sm:p-12 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-5 relative">
          <img
            className="w-full h-auto rounded-3xl object-cover shadow-xl border border-slate-200"
            src={assets.about_image}
            alt="About Doctapp"
          />
          <div className="absolute -bottom-6 -right-6 bg-indigo-600 text-white p-4 rounded-2xl shadow-xl hidden sm:flex items-center gap-3">
            <Award className="w-8 h-8 text-indigo-200" />
            <div className="text-left">
              <p className="text-xs font-medium text-indigo-200">Established Trust</p>
              <p className="text-sm font-bold">100% Certified Doctors</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6 text-left">
          <h2 className="text-2xl font-bold text-slate-900">
            Pioneering Seamless Doctor Appointments
          </h2>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Welcome to Doctapp, your trusted digital healthcare companion designed to simplify appointment scheduling and medical management. We understand the friction in traditional healthcare — long waiting lines and cumbersome booking systems.
          </p>

          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Doctapp is committed to excellence in healthcare technology. We continuously integrate cutting-edge features to ensure high reliability, instant slot availability, and complete patient data security.
          </p>

          <div className="p-6 rounded-2xl bg-indigo-50/60 border border-indigo-100 space-y-2">
            <h3 className="text-sm font-bold text-indigo-900 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-indigo-600" />
              Our Core Vision
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              To create an effortless healthcare experience for everyone by offering instant access to top-rated medical specialists whenever and wherever needed.
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us Cards */}
      <div className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">WHY CHOOSE DOCTAPP</h2>
          <p className="text-slate-500 text-sm">Built for maximum efficiency, trust, and convenience.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all text-left space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">EFFICIENCY</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Streamlined appointment scheduling that fits effortlessly into your busy lifestyle without wait times.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all text-left space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">CONVENIENCE</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Access an extensive network of verified healthcare professionals and specialist clinics in your area.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white p-8 rounded-3xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all text-left space-y-4"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">PERSONALIZATION</h3>
            <p className="text-slate-500 text-sm leading-relaxed">
              Tailored medical recommendations, instant booking notifications, and comprehensive health history tracking.
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};
