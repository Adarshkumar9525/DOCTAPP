import React, { useState, useContext, useEffect } from "react";
import axios from "axios";
import { AppContext } from "../context/AppContext.jsx";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sparkles, 
  ArrowRight, 
  ShieldCheck 
} from "lucide-react";

const Login = () => {
  const {
    backendUrl,
    token,
    setToken,
    loadUserProfileData,
  } = useContext(AppContext);

  const navigate = useNavigate();

  const [authMode, setAuthMode] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  /* ================= SUBMIT HANDLER ================= */
  const onSubmitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let data;

      if (authMode === "Sign Up") {
        const response = await axios.post(
          `${backendUrl}/api/user/register`,
          { name, email, password }
        );
        data = response.data;
      } else {
        const response = await axios.post(
          `${backendUrl}/api/user/login`,
          { email, password }
        );
        data = response.data;
      }

      if (data.success) {
        localStorage.setItem("token", data.token);
        setToken(data.token);

        await loadUserProfileData();

        setName("");
        setEmail("");
        setPassword("");

        toast.success(
          authMode === "Sign Up"
            ? "Account created successfully!"
            : "Welcome back! Login successful."
        );

        navigate("/");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Authentication failed. Please check credentials."
      );
    } finally {
      setLoading(false);
    }
  };

  /* ================= AUTO REDIRECT IF LOGGED IN ================= */
  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md bg-white rounded-3xl border border-slate-200/80 shadow-2xl p-8 sm:p-10 space-y-6 relative overflow-hidden"
      >
        {/* Background Ambient Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

        {/* Tabbed Auth Mode Switcher */}
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/60">
          <button
            type="button"
            onClick={() => setAuthMode("Sign Up")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-300 ${
              authMode === "Sign Up"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Create Account
          </button>
          <button
            type="button"
            onClick={() => setAuthMode("Login")}
            className={`flex-1 py-2.5 rounded-xl text-xs font-extrabold transition-all duration-300 ${
              authMode === "Login"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Sign In
          </button>
        </div>

        {/* Form Title Header */}
        <div className="text-left space-y-1">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            {authMode === "Sign Up" ? "Get Started with Doctapp" : "Welcome Back"}
          </h2>
          <p className="text-slate-500 text-xs leading-relaxed">
            {authMode === "Sign Up"
              ? "Join thousands of patients accessing top-rated healthcare."
              : "Sign in to manage your appointments and health records."}
          </p>
        </div>

        {/* Form Body */}
        <form onSubmit={onSubmitHandler} className="space-y-4 text-left">
          
          {/* Full Name Field */}
          {authMode === "Sign Up" && (
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-700">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {/* Email Address Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                type="email"
                placeholder="name@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                className="w-full pl-10 pr-12 py-3 rounded-2xl bg-slate-50 border border-slate-200 text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            type="submit"
            disabled={loading}
            className="w-full glass-button text-white font-bold text-sm py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 mt-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{authMode === "Sign Up" ? "Create Account" : "Sign In"}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </form>

        {/* Footer Toggle Text */}
        <div className="pt-2 text-center text-xs text-slate-500 font-medium">
          {authMode === "Sign Up" ? (
            <p>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setAuthMode("Login")}
                className="text-indigo-600 font-bold hover:underline"
              >
                Sign in here
              </button>
            </p>
          ) : (
            <p>
              Don't have an account yet?{" "}
              <button
                type="button"
                onClick={() => setAuthMode("Sign Up")}
                className="text-indigo-600 font-bold hover:underline"
              >
                Create one now
              </button>
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
