import React from 'react';
import { useNavigate } from 'react-router-dom';
import { assets } from '../assets/assets';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck } from 'lucide-react';

const Banner = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-900 via-indigo-800 to-slate-900 text-white shadow-2xl my-16">
      {/* Background Decorative Lighting */}
      <div className="absolute top-0 right-1/3 w-80 h-80 bg-teal-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 py-12 lg:py-16 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
        
        {/* Left Text Content */}
        <div className="flex-1 text-left space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-200 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Join 50,000+ Satisfied Patients</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
            Book Appointment <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 via-teal-200 to-indigo-200">
              With 100+ Verified Doctors
            </span>
          </h2>

          <p className="text-indigo-100/80 text-sm sm:text-base max-w-lg leading-relaxed">
            Create your account today to unlock instant appointment booking, real-time medical updates, and secure digital health records.
          </p>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              navigate('/login');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 bg-white text-indigo-600 hover:bg-slate-50 font-bold px-8 py-4 rounded-full text-sm sm:text-base shadow-xl shadow-black/20 transition-all duration-300 group"
          >
            <Sparkles className="w-5 h-5 text-indigo-500" />
            <span>Create Free Account</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Right Doctor Image */}
        <div className="hidden md:block w-1/2 lg:w-[380px] relative">
          <img
            className="w-full h-auto object-contain drop-shadow-2xl translate-y-4"
            src={assets.appointment_img}
            alt="Doctor Banner"
          />
        </div>

      </div>
    </section>
  );
};

export default Banner;