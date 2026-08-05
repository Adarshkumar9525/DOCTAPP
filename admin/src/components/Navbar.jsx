import React, { useContext } from 'react';
import { assets } from '../assets_admin/assets';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from "../context/DoctorContext";
import { useNavigate } from 'react-router-dom';
import { LogOut, Shield, Stethoscope, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const { token, setToken } = useContext(AdminContext);
  const { dToken, setDToken } = useContext(DoctorContext);
  const navigate = useNavigate();

  const logoutAdmin = () => {
    localStorage.removeItem('aToken');
    localStorage.removeItem('dToken');
    setToken('');
    setDToken('');
    navigate('/');
  };

  const logoutDoctor = () => {
    localStorage.removeItem('dToken');
    localStorage.removeItem('aToken');
    setDToken('');
    setToken('');
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 glass-nav transition-all duration-300">
      <div className="w-full px-4 sm:px-8 h-20 flex items-center justify-between">
        
        {/* LOGO & ROLE BADGE */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <img className="h-9 w-auto object-contain" src={assets.admin_logo} alt="Doctapp Logo" />

          {token ? (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 border border-indigo-200 text-indigo-600 shadow-sm">
              <Shield className="w-3.5 h-3.5" />
              <span>Admin Portal</span>
            </span>
          ) : dToken ? (
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-teal-50 border border-teal-200 text-teal-600 shadow-sm">
              <Stethoscope className="w-3.5 h-3.5" />
              <span>Doctor Portal</span>
            </span>
          ) : null}
        </div>

        {/* LOGOUT ACTION */}
        <div>
          {token ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={logoutAdmin}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-all"
            >
              <LogOut className="w-4 h-4 text-indigo-300" />
              <span>Logout</span>
            </motion.button>
          ) : dToken ? (
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={logoutDoctor}
              className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-2.5 rounded-full flex items-center gap-2 shadow-md transition-all"
            >
              <LogOut className="w-4 h-4 text-teal-300" />
              <span>Doctor Logout</span>
            </motion.button>
          ) : null}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
