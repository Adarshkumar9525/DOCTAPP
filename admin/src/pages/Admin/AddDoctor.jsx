import React, { useContext, useState } from "react";
import { assets } from "../../assets_admin/assets";
import { AdminContext } from "../../context/AdminContext";
import { toast } from "react-hot-toast";
import axios from "axios";
import { motion } from "framer-motion";
import { 
  UserPlus, 
  Upload, 
  User, 
  Mail, 
  Lock, 
  Award, 
  DollarSign, 
  Stethoscope, 
  BookOpen, 
  MapPin, 
  FileText,
  Sparkles
} from "lucide-react";

const AddDoctor = () => {
  const [docImg, setDocImg] = useState(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [experience, setExperience] = useState("1 Year");
  const [fee, setFee] = useState("");
  const [speciality, setSpeciality] = useState("General physician");
  const [education, setEducation] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [about, setAbout] = useState("");
  const [loading, setLoading] = useState(false);

  const { backendUrl, token } = useContext(AdminContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!docImg) {
      return toast.error("Please upload doctor image");
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("image", docImg);
      formData.append("name", name);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("speciality", speciality);
      formData.append("experience", experience);
      formData.append("fees", fee);
      formData.append("degree", education);
      formData.append("about", about);
      formData.append("address.line1", address1);
      formData.append("address.line2", address2);
      formData.append("address", JSON.stringify({ line1: address1, line2: address2 }));

      const { data } = await axios.post(
        `${backendUrl}/api/admin/add-doctor`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message);

        setDocImg(null);
        setName("");
        setEmail("");
        setPassword("");
        setExperience("1 Year");
        setFee("");
        setSpeciality("General physician");
        setEducation("");
        setAddress1("");
        setAddress2("");
        setAbout("");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log("Add doctor error:", error.response?.data || error.message);
      toast.error(error.response?.data?.message || "Failed to add doctor");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto space-y-6 text-left"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
          <UserPlus className="w-7 h-7 text-indigo-600" />
          Onboard New Medical Doctor
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Register verified doctors to the platform catalog with specialty and pricing credentials.
        </p>
      </div>

      <form onSubmit={onSubmitHandler} className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-8">
        
        {/* Upload Image Section */}
        <div className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl bg-slate-50 border border-slate-200/60">
          <label htmlFor="doc-img" className="relative cursor-pointer group">
            <div className="w-28 h-28 rounded-2xl border-2 border-dashed border-indigo-300 bg-white flex flex-col items-center justify-center overflow-hidden hover:border-indigo-500 transition-colors">
              {docImg ? (
                <img
                  src={URL.createObjectURL(docImg)}
                  alt="Doctor Upload"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center text-slate-400 group-hover:text-indigo-600 transition-colors">
                  <Upload className="w-8 h-8 mb-1" />
                  <span className="text-[10px] font-bold">Upload Photo</span>
                </div>
              )}
            </div>
          </label>
          <input
            type="file"
            id="doc-img"
            hidden
            accept="image/*"
            onChange={(e) => setDocImg(e.target.files[0])}
          />
          <div className="space-y-1 text-center sm:text-left">
            <h3 className="text-sm font-bold text-slate-800">Doctor Profile Picture</h3>
            <p className="text-xs text-slate-500 max-w-xs">
              Upload a professional high-resolution headshot. PNG or JPG format accepted.
            </p>
          </div>
        </div>

        {/* Input Fields Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Doctor Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Dr. Jane Doe"
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Doctor Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              placeholder="doctor@doctapp.com"
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Account Password</label>
            <input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              placeholder="••••••••"
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Experience</label>
            <select
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((yr) => (
                <option key={yr} value={`${yr} ${yr === 1 ? 'Year' : 'Years'}`}>
                  {yr} {yr === 1 ? 'Year' : 'Years'}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Consultation Fee</label>
            <input
              value={fee}
              onChange={(e) => setFee(e.target.value)}
              type="number"
              placeholder="₹ Fee amount"
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Speciality</label>
            <select
              value={speciality}
              onChange={(e) => setSpeciality(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="General physician">General physician</option>
              <option value="Gynecologist">Gynecologist</option>
              <option value="Dermatologist">Dermatologist</option>
              <option value="Pediatrician">Pediatrician</option>
              <option value="Neurologist">Neurologist</option>
              <option value="Gastroenterologist">Gastroenterologist</option>
            </select>
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700">Education & Qualifications</label>
            <input
              value={education}
              onChange={(e) => setEducation(e.target.value)}
              type="text"
              placeholder="MBBS, MD Cardiology"
              className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              required
            />
          </div>

          <div className="space-y-1.5 md:col-span-2">
            <label className="text-xs font-bold text-slate-700">Clinic Address</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
                type="text"
                placeholder="Address Line 1"
                className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                required
              />
              <input
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
                type="text"
                placeholder="Address Line 2"
                className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                required
              />
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">About Doctor</label>
          <textarea
            value={about}
            onChange={(e) => setAbout(e.target.value)}
            rows={4}
            placeholder="Write a brief professional background..."
            className="w-full bg-slate-50 border border-slate-200 p-3 rounded-2xl text-sm font-medium focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            required
          />
        </div>

        <motion.button
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          type="submit"
          disabled={loading}
          className="glass-button text-white font-bold text-sm px-10 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25"
        >
          {loading ? "Registering Doctor..." : "Complete Doctor Registration"}
        </motion.button>

      </form>
    </motion.div>
  );
};

export default AddDoctor;
