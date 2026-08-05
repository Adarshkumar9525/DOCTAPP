import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Star, Clock, CheckCircle2, ChevronRight, Award, ShieldCheck } from 'lucide-react';

const TopDoctors = () => {
  const navigate = useNavigate();
  const { doctors, currencySymbol } = useContext(AppContext);

  return (
    <section className="py-16 text-slate-800">
      <div className="flex flex-col items-center gap-3 text-center max-w-2xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-semibold uppercase tracking-wider">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          <span>Top Doctors To Book</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Handpicked Medical Experts
        </h2>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Consult with highly experienced specialists for seamless online & offline healthcare appointments.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2">
        {doctors.slice(0, 8).map((item, index) => {
          const isAvailable = item.available !== false;
          return (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => {
                navigate(`/appointment/${item._id}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Image Container with Availability Badge */}
              <div className="relative overflow-hidden bg-gradient-to-b from-indigo-50/50 to-slate-100/50 aspect-[4/3]">
                <img
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                  alt={`Dr. ${item.name}`}
                />
                
                {/* Status Indicator Pill */}
                <div className="absolute top-3 left-3 z-10">
                  <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md shadow-sm border ${
                    isAvailable 
                      ? 'bg-emerald-500/90 text-white border-emerald-400' 
                      : 'bg-slate-500/90 text-white border-slate-400'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${isAvailable ? 'bg-white animate-pulse' : 'bg-slate-200'}`} />
                    <span>{isAvailable ? 'Available' : 'Unavailable'}</span>
                  </div>
                </div>

                {/* Experience Badge */}
                {item.experience && (
                  <div className="absolute bottom-3 right-3 z-10">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/95 text-slate-800 text-xs font-semibold shadow-md backdrop-blur-md border border-white">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{item.experience}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Doctor Details Body */}
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide bg-indigo-50 px-2.5 py-0.5 rounded-md">
                      {item.speciality}
                    </span>
                    {item.fees && (
                      <span className="text-xs font-extrabold text-slate-700">
                        {currencySymbol}{item.fees}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-slate-900 text-lg group-hover:text-indigo-600 transition-colors line-clamp-1">
                    {item.name}
                  </h3>

                  {item.degree && (
                    <p className="text-slate-500 text-xs mt-0.5 line-clamp-1 font-medium">
                      {item.degree}
                    </p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-indigo-600 group-hover:underline flex items-center gap-1">
                    Book Consultation
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded-md">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>4.9</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-center mt-12">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {
            navigate('/doctors');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="glass-button text-white font-semibold text-sm px-10 py-3.5 rounded-full flex items-center gap-2 shadow-lg shadow-indigo-500/25"
        >
          <span>Explore All Doctors</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </section>
  );
};

export default TopDoctors;
