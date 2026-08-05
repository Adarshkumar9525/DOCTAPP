import React, { useContext, useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Filter, 
  Search, 
  X, 
  CheckCircle2, 
  Star, 
  Clock, 
  ChevronRight, 
  UserCheck,
  RotateCcw
} from 'lucide-react';

const specialtiesList = [
  'General physician',
  'Gynecologist',
  'Dermatologist',
  'Pediatricians',
  'Neurologist',
  'Gastroenterologist'
];

const Doctors = () => {
  const { speciality } = useParams();
  const [filterDoc, setFilterDoc] = useState([]);
  const [showFilter, setShowFilter] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { doctors, currencySymbol } = useContext(AppContext);

  useEffect(() => {
    let result = doctors;

    if (speciality) {
      result = result.filter((doc) => doc.speciality.toLowerCase() === speciality.toLowerCase());
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter((doc) => 
        doc.name.toLowerCase().includes(q) || 
        doc.speciality.toLowerCase().includes(q)
      );
    }

    setFilterDoc(result);
  }, [doctors, speciality, searchQuery]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6"
    >
      {/* Header & Search Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Find & Book Medical Specialists
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Browse through top certified doctors by specialty and schedule your consultation.
          </p>
        </div>

        {/* Realtime Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search doctor or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="flex flex-col lg:flex-row items-start gap-8">
        
        {/* Mobile Filter Toggle Button */}
        <div className="w-full lg:hidden flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
          <span className="text-sm font-bold text-slate-800 flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-600" />
            Filters {speciality && `(${speciality})`}
          </span>
          <button
            onClick={() => setShowFilter((prev) => !prev)}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              showFilter
                ? 'bg-indigo-600 text-white shadow-md'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <span>{showFilter ? 'Hide Filters' : 'Show Filters'}</span>
          </button>
        </div>

        {/* Sidebar Specialty Filter */}
        <aside
          className={`w-full lg:w-72 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex-shrink-0 space-y-4 ${
            showFilter ? 'block' : 'hidden lg:block'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
              <Filter className="w-4 h-4 text-indigo-600" />
              <span>Specialties</span>
            </h3>
            {speciality && (
              <button
                onClick={() => navigate('/doctors')}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            )}
          </div>

          <div className="space-y-2">
            <button
              onClick={() => navigate('/doctors')}
              className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-all flex items-center justify-between ${
                !speciality
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              <span>All Specialties</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${!speciality ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                {doctors.length}
              </span>
            </button>

            {specialtiesList.map((item) => {
              const isActive = speciality === item;
              const count = doctors.filter(d => d.speciality === item).length;

              return (
                <button
                  key={item}
                  onClick={() =>
                    isActive ? navigate('/doctors') : navigate(`/doctors/${item}`)
                  }
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-semibold transition-all flex items-center justify-between ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className="truncate">{item}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Doctor Grid */}
        <div className="flex-1 w-full">
          {filterDoc.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
              <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto">
                <UserCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">No Doctors Found</h3>
              <p className="text-slate-500 text-sm max-w-sm mx-auto">
                We couldn't find any doctor matching your current filter criteria. Try clearing search or selecting a different specialty.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  navigate('/doctors');
                }}
                className="glass-button text-white font-semibold text-sm px-6 py-2.5 rounded-full inline-flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset All Filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filterDoc.map((item, index) => {
                const isAvailable = item.available !== false;
                return (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    onClick={() => {
                      navigate(`/appointment/${item._id}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl hover:border-indigo-200 transition-all duration-300 flex flex-col justify-between"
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
                          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/95 text-slate-800 text-xs font-semibold shadow-md backdrop-blur-md">
                            <Clock className="w-3.5 h-3.5 text-indigo-500" />
                            <span>{item.experience}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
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
          )}
        </div>

      </div>
    </motion.div>
  );
};

export default Doctors;
