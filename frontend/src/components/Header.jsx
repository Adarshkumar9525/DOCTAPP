import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';
import { ArrowRight, ShieldCheck, Star, Calendar, Users, Award } from 'lucide-react';

const Header = () => {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-indigo-600 to-blue-700 text-white shadow-2xl shadow-indigo-500/20 mb-12">
      {/* Background Subtle Shapes */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 lg:py-20 flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
        
        {/* Left Content Column */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 flex flex-col items-start gap-6 text-left"
        >
          {/* Trust Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-semibold tracking-wide text-indigo-100 shadow-inner">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Top Rated Healthcare Platform</span>
            <div className="flex items-center gap-0.5 ml-1 text-amber-300">
              <Star className="w-3 h-3 fill-amber-300" />
              <span className="text-xs font-bold text-white">4.9</span>
            </div>
          </div>

          {/* Hero Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight">
            Book Appointments <br />
            With <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-200">Trusted Doctors</span>
          </h1>

          {/* Social Proof & Description */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 text-indigo-100 text-sm font-medium leading-relaxed">
            <img 
              className="w-28 h-auto object-contain drop-shadow-md" 
              src={assets.group_profiles} 
              alt="Satisfied patients" 
            />
            <p className="max-w-md">
              Simply browse through our extensive directory of verified medical specialists and schedule your consultation in seconds.
            </p>
          </div>

          {/* CTA Buttons & Stats */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#speciality"
              className="inline-flex items-center gap-3 bg-white text-indigo-600 hover:bg-slate-50 font-bold px-8 py-4 rounded-full text-base shadow-xl shadow-black/10 transition-all duration-300 group"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </motion.a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-6 pt-6 border-t border-white/10 w-full">
            <div>
              <div className="text-2xl font-black text-white">100+</div>
              <div className="text-xs font-medium text-indigo-200">Verified Doctors</div>
            </div>
            <div>
              <div className="text-2xl font-black text-white">15+</div>
              <div className="text-xs font-medium text-indigo-200">Specialities</div>
            </div>
            <div>
              <div className="text-2xl font-black text-white">99.8%</div>
              <div className="text-xs font-medium text-indigo-200">Satisfaction</div>
            </div>
          </div>

        </motion.div>

        {/* Right Hero Image Column */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full md:w-1/2 relative flex justify-center items-end"
        >
          <div className="relative w-full max-w-lg">
            <img
              className="w-full h-auto object-contain rounded-2xl drop-shadow-2xl translate-y-4 md:translate-y-8"
              src={assets.header_img}
              alt="Medical Professional Team"
            />
            
            {/* Floating Glass Accent Card 1 */}
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute top-10 -left-4 hidden sm:flex items-center gap-3 bg-white/90 backdrop-blur-md p-3 px-4 rounded-2xl shadow-xl text-slate-800 border border-white/40"
            >
              <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">Easy Scheduling</p>
                <p className="text-sm font-bold text-slate-900">Book in 30 Seconds</p>
              </div>
            </motion.div>

            {/* Floating Glass Accent Card 2 */}
            <motion.div 
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.5 }}
              className="absolute bottom-16 -right-4 hidden sm:flex items-center gap-3 bg-white/90 backdrop-blur-md p-3 px-4 rounded-2xl shadow-xl text-slate-800 border border-white/40"
            >
              <div className="p-2 bg-indigo-100 text-indigo-600 rounded-xl">
                <Award className="w-5 h-5" />
              </div>
              <div className="text-left">
                <p className="text-xs text-slate-500 font-medium">Top Doctors</p>
                <p className="text-sm font-bold text-slate-900">100% Certified</p>
              </div>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Header;
