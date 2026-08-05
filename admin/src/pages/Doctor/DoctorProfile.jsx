import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";
import { 
  User, 
  Award, 
  DollarSign, 
  MapPin, 
  CheckSquare, 
  Edit3, 
  Save, 
  X, 
  Info,
  Stethoscope
} from "lucide-react";

const DoctorProfile = () => {
  const { dToken, profileData, getProfileData, backendUrl } = useContext(DoctorContext);
  const { currency } = useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [fees, setFees] = useState("");
  const [address1, setAddress1] = useState("");
  const [address2, setAddress2] = useState("");
  const [available, setAvailable] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  useEffect(() => {
    if (profileData) {
      setFees(profileData.fees || "");
      setAddress1(profileData.address?.line1 || "");
      setAddress2(profileData.address?.line2 || "");
      setAvailable(profileData.available || false);
    }
  }, [profileData]);

  const updateDoctorProfile = async () => {
    setLoading(true);
    try {
      const updateData = {
        fees,
        available,
        address: {
          line1: address1,
          line2: address2,
        },
      };

      const { data } = await axios.post(
        `${backendUrl}/api/doctor/update-profile`,
        updateData,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (data.success) {
        toast.success(data.message);
        await getProfileData();
        setIsEdit(false);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!profileData) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto space-y-8 text-left"
    >
      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left z-10 w-full">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-4 border-white shadow-md bg-indigo-50 flex-shrink-0">
            <img
              src={profileData.image}
              alt={profileData.name}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-1.5 flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md inline-flex items-center gap-1">
                <Stethoscope className="w-3.5 h-3.5" />
                {profileData.speciality}
              </span>
              {profileData.experience && (
                <span className="text-xs font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-md inline-flex items-center gap-1">
                  <Award className="w-3.5 h-3.5 text-indigo-500" />
                  {profileData.experience}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              {profileData.name}
            </h1>

            <p className="text-slate-500 text-sm font-semibold">
              {profileData.degree}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="z-10 flex-shrink-0 w-full sm:w-auto">
          {isEdit ? (
            <div className="flex items-center gap-2">
              <button
                onClick={updateDoctorProfile}
                disabled={loading}
                className="flex-1 sm:flex-none glass-button text-white font-bold text-xs px-6 py-3 rounded-2xl flex items-center justify-center gap-2 shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>{loading ? "Saving..." : "Save Changes"}</span>
              </button>
              <button
                onClick={() => setIsEdit(false)}
                className="px-4 py-3 rounded-2xl border border-slate-200 text-slate-600 font-bold text-xs hover:bg-slate-100 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-6 py-3 rounded-2xl flex items-center justify-center gap-2 shadow-md transition-all"
            >
              <Edit3 className="w-4 h-4" />
              <span>Edit Profile</span>
            </button>
          )}
        </div>
      </div>

      {/* Details Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* About Doctor */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3 md:col-span-2">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Info className="w-4 h-4 text-indigo-600" />
            About Medical Practice
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            {profileData.about || "Experienced specialist offering comprehensive patient consultations."}
          </p>
        </div>

        {/* Consultation Fee */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-indigo-600" />
            Appointment Fee
          </h2>
          {isEdit ? (
            <input
              type="number"
              className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-bold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              value={fees}
              onChange={(e) => setFees(e.target.value)}
            />
          ) : (
            <p className="text-2xl font-black text-slate-900 bg-slate-50 p-3 rounded-2xl border border-slate-100">
              {currency || "₹"}{profileData.fees}
            </p>
          )}
        </div>

        {/* Availability Toggle */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-indigo-600" />
            Booking Availability Status
          </h2>
          <div className="flex items-center justify-between p-3 bg-slate-50 rounded-2xl border border-slate-100">
            <span className="text-sm font-bold text-slate-700">Currently Accepting Appointments</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={available}
                disabled={!isEdit}
                onChange={() => setAvailable(!available)}
                className="sr-only peer"
              />
              <div className="w-10 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
          </div>
        </div>

        {/* Address Lines */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4 md:col-span-2">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-600" />
            Clinic / Hospital Address
          </h2>
          {isEdit ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                value={address1}
                onChange={(e) => setAddress1(e.target.value)}
              />
              <input
                type="text"
                className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                value={address2}
                onChange={(e) => setAddress2(e.target.value)}
              />
            </div>
          ) : (
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 font-semibold text-slate-800">
              <p>{profileData.address?.line1 || "No street address specified"}</p>
              <p className="text-slate-500 text-xs mt-0.5">{profileData.address?.line2}</p>
            </div>
          )}
        </div>

      </div>
    </motion.div>
  );
};

export default DoctorProfile;
