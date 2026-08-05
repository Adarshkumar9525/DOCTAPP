import React, { useEffect, useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, ChevronRight, Clock, UserCheck } from 'lucide-react';

const RelatedDoctors = ({ speciality, docId }) => {
  const { doctors, currencySymbol } = useContext(AppContext);
  const navigate = useNavigate();
  const [relDocs, setRelDocs] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDocs(doctorsData);
    }
  }, [doctors, speciality, docId]);

  if (relDocs.length === 0) return null;

  return (
    <section className="py-12 border-t border-slate-200/80 mt-16">
      <div className="flex flex-col items-center gap-3 text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold uppercase tracking-wider">
          <UserCheck className="w-4 h-4 text-indigo-500" />
          <span>Similar Specialists</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Related Doctors in {speciality}
        </h2>
        <p className="text-slate-500 text-sm leading-relaxed">
          Other highly recommended specialists in the same medical domain.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-2">
        {relDocs.slice(0, 4).map((item, index) => {
          const isAvailable = item.available !== false;
          return (
            <motion.div
              key={item._id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              onClick={() => {
                navigate(`/appointment/${item._id}`);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden cursor-pointer shadow-sm hover:shadow-xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="relative overflow-hidden bg-slate-50 aspect-[4/3]">
                <img
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  src={item.image}
                  alt={`Dr. ${item.name}`}
                />
                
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

                {item.experience && (
                  <div className="absolute bottom-3 right-3 z-10">
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/95 text-slate-800 text-xs font-semibold shadow-sm backdrop-blur-md">
                      <Clock className="w-3 h-3 text-indigo-500" />
                      <span>{item.experience}</span>
                    </div>
                  </div>
                )}
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-bold text-indigo-600 uppercase tracking-wide bg-indigo-50 px-2 py-0.5 rounded">
                      {item.speciality}
                    </span>
                    {item.fees && (
                      <span className="text-xs font-extrabold text-slate-700">
                        {currencySymbol}{item.fees}
                      </span>
                    )}
                  </div>

                  <h3 className="font-bold text-slate-900 text-base group-hover:text-indigo-600 transition-colors line-clamp-1">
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
                    Book Now
                    <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                  <div className="flex items-center gap-1 text-amber-500 text-xs font-bold bg-amber-50 px-2 py-0.5 rounded">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>4.9</span>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default RelatedDoctors;
