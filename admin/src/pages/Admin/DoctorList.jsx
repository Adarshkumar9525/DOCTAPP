import React, { useContext, useEffect } from 'react';
import { AdminContext } from "../../context/AdminContext";
import { motion } from 'framer-motion';
import { Users, Clock, Award } from 'lucide-react';

const DoctorList = () => { 
  const { doctors, token, getAllDoctors, changeAvailability } = useContext(AdminContext);

  useEffect(() => {
    if (token) {
      getAllDoctors();
    }
  }, [token]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-7xl mx-auto text-left"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Users className="w-7 h-7 text-indigo-600" />
            Registered Doctor Catalog
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Toggle doctor availability status for live patient bookings.
          </p>
        </div>
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 self-start sm:self-auto">
          Total Doctors: {doctors.length}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {doctors.map((item, index) => (
          <motion.div
            key={item._id || index}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.03 }}
            className="bg-white rounded-3xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
              <img
                className="w-full h-full object-cover object-top"
                src={item.image}
                alt={item.name}
              />
              {item.experience && (
                <span className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-md px-2.5 py-1 rounded-xl text-xs font-bold text-slate-800 shadow-sm border border-white">
                  {item.experience}
                </span>
              )}
            </div>

            <div className="p-5 space-y-3">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                  {item.speciality}
                </span>
                <h3 className="font-bold text-slate-900 text-base mt-1 line-clamp-1">
                  {item.name}
                </h3>
              </div>

              {/* Toggle Switch */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-bold text-slate-600">Available for Booking</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.available}
                    onChange={() => changeAvailability(item._id)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-indigo-600"></div>
                </label>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default DoctorList;