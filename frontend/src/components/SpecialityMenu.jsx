import React from 'react';
import { specialityData } from '../assets/assets';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Stethoscope } from 'lucide-react';

const SpecialityMenu = () => {
  return (
    <section className="py-16 text-slate-800" id="speciality">
      <div className="flex flex-col items-center gap-3 text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wider">
          <Stethoscope className="w-3.5 h-3.5" />
          <span>Medical Specialties</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Find Doctor By Speciality
        </h2>
        <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
          Select a medical field to explore top-rated, certified specialists available for immediate booking.
        </p>
      </div>

      <div className="flex justify-start sm:justify-center gap-6 pt-2 pb-6 w-full overflow-x-auto no-scrollbar scroll-smooth px-2">
        {specialityData.map((item, index) => (
          <motion.div
            key={item.speciality}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.05 }}
          >
            <Link
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              to={`/doctors/${item.speciality}`}
              className="group flex flex-col items-center flex-shrink-0 w-28 sm:w-36 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 transform hover:-translate-y-1.5"
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 mb-3 rounded-2xl bg-gradient-to-b from-indigo-50 to-slate-50 flex items-center justify-center p-3 group-hover:scale-110 group-hover:bg-indigo-600 transition-all duration-300 shadow-inner">
                <img
                  className="w-full h-full object-contain filter group-hover:brightness-200 transition-all duration-300"
                  src={item.image}
                  alt={item.speciality}
                />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-700 group-hover:text-indigo-600 transition-colors text-center line-clamp-1">
                {item.speciality}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default SpecialityMenu;
