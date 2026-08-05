import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { 
  User, 
  Calendar, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown, 
  Home as HomeIcon, 
  Users, 
  Info, 
  PhoneCall, 
  Sparkles,
  ShieldCheck,
  Bot
} from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
    setShowDropdown(false);
    navigate("/login");
  };

  const navLinks = [
    { path: "/", label: "Home", icon: HomeIcon },
    { path: "/doctors", label: "All Doctors", icon: Users },
    { path: "/symptom-checker", label: "AI Symptom Checker", icon: Bot, isAi: true },
    { path: "/about", label: "About", icon: Info },
    { path: "/contact", label: "Contact", icon: PhoneCall },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* LOGO */}
        <div 
          onClick={() => navigate("/")} 
          className="flex items-center gap-2 cursor-pointer group"
        >
          <img
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            src={assets.logo}
            alt="Doctor App Logo"
          />
        </div>

        {/* DESKTOP NAV LINKS */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-full border border-slate-200/60 shadow-inner">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  isActive
                    ? "text-indigo-600 bg-white shadow-sm"
                    : "text-slate-600 hover:text-indigo-600 hover:bg-white/60"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <link.icon className={`w-4 h-4 ${isActive ? "text-indigo-600" : "text-slate-400"}`} />
                  <span>{link.label}</span>
                  {link.isAi && (
                    <span className="text-[10px] font-extrabold uppercase px-1.5 py-0.2 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-full shadow-sm animate-pulse">
                      AI
                    </span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* RIGHT ACTION BUTTON / USER PROFILE */}
        <div className="flex items-center gap-4">
          {token && userData ? (
            <div className="relative">
              <button
                onClick={() => setShowDropdown((prev) => !prev)}
                className="flex items-center gap-3 p-1.5 pr-3 rounded-full bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                <div className="relative">
                  <img
                    className="w-9 h-9 rounded-full object-cover border border-indigo-100"
                    src={userData?.image || assets.profile_pic}
                    alt={userData?.name || "Profile"}
                  />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white" />
                </div>
                <div className="hidden sm:flex flex-col text-left">
                  <span className="text-xs font-bold text-slate-800 line-clamp-1">
                    {userData?.name || "Patient"}
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 flex items-center gap-1">
                    <ShieldCheck className="w-2.5 h-2.5 text-indigo-500" /> Account
                  </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${showDropdown ? "rotate-180" : ""}`} />
              </button>

              {/* USER DROPDOWN MENU */}
              <AnimatePresence>
                {showDropdown && (
                  <>
                    <div 
                      className="fixed inset-0 z-10" 
                      onClick={() => setShowDropdown(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute right-0 mt-3 w-60 glass-dropdown rounded-2xl p-2 z-20 shadow-xl border border-slate-100"
                    >
                      <div className="px-4 py-3 border-b border-slate-100 mb-1">
                        <p className="text-xs font-medium text-slate-400">Signed in as</p>
                        <p className="text-sm font-bold text-slate-800 truncate">{userData?.email || "patient@example.com"}</p>
                      </div>

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          navigate("/my-profile");
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center gap-3"
                      >
                        <User className="w-4 h-4 text-indigo-500" />
                        My Profile
                      </button>

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          navigate("/my-appointments");
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center gap-3"
                      >
                        <Calendar className="w-4 h-4 text-indigo-500" />
                        My Appointments
                      </button>

                      <button
                        onClick={() => {
                          setShowDropdown(false);
                          navigate("/symptom-checker");
                        }}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors flex items-center gap-3"
                      >
                        <Bot className="w-4 h-4 text-indigo-500" />
                        AI Symptom Checker
                      </button>

                      <div className="my-1 border-t border-slate-100" />

                      <button
                        onClick={logout}
                        className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium text-rose-600 hover:bg-rose-50 transition-colors flex items-center gap-3"
                      >
                        <LogOut className="w-4 h-4 text-rose-500" />
                        Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="glass-button text-white font-semibold text-sm px-6 py-2.5 rounded-full flex items-center gap-2 transition-all duration-300"
            >
              <Sparkles className="w-4 h-4 text-indigo-200" />
              <span>Create Account</span>
            </button>
          )}

          {/* MOBILE MENU TOGGLE BUTTON */}
          <button
            onClick={() => setShowMenu((prev) => !prev)}
            className="md:hidden p-2 rounded-xl text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {showMenu ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE DRAWER */}
      <AnimatePresence>
        {showMenu && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden glass-nav border-t border-slate-200/80 overflow-hidden"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setShowMenu(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      isActive
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-200"
                        : "text-slate-700 hover:bg-slate-100"
                    }`
                  }
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.label}</span>
                  {link.isAi && (
                    <span className="ml-auto text-[10px] font-extrabold uppercase px-2 py-0.5 bg-gradient-to-r from-indigo-600 to-blue-500 text-white rounded-full">
                      AI
                    </span>
                  )}
                </NavLink>
              ))}

              {!token && (
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setShowMenu(false);
                      navigate("/login");
                    }}
                    className="w-full glass-button text-white font-semibold text-center py-3 rounded-xl flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Create Account</span>
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
