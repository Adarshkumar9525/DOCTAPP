import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import { motion } from "framer-motion";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  Camera, 
  Edit3, 
  Save, 
  X, 
  CheckCircle2,
  ShieldCheck
} from "lucide-react";

const MyProfile = () => {
  const { userData, token, backendUrl, loadUserProfileData } =
    useContext(AppContext);

  const [isEdit, setIsEdit] = useState(false);
  const [editData, setEditData] = useState(null);
  const [image, setImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (token) loadUserProfileData();
  }, [token]);

  useEffect(() => {
    if (userData) {
      setEditData({
        ...userData,
        address: userData.address || { line1: "", line2: "" },
      });
    }
  }, [userData]);

  useEffect(() => {
    if (!image) return setPreviewImage(null);
    const url = URL.createObjectURL(image);
    setPreviewImage(url);
    return () => URL.revokeObjectURL(url);
  }, [image]);

  const updateUserProfile = async () => {
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("name", editData.name);
      formData.append("phone", editData.phone || "");
      formData.append("gender", editData.gender || "");
      formData.append("dob", editData.dob || "");
      formData.append("address", JSON.stringify(editData.address || { line1: "", line2: "" }));
      if (image) formData.append("image", image);

      const { data } = await axios.post(
        `${backendUrl}/api/user/update-profile`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success("Profile updated successfully");
        await loadUserProfileData();
        setIsEdit(false);
        setImage(null);
      } else {
        toast.error(data.message);
      }
    } catch (err) {
      toast.error("Profile update failed");
    } finally {
      setLoading(false);
    }
  };

  if (!editData) {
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
      className="max-w-4xl mx-auto space-y-8"
    >
      {/* Header Profile Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left z-10 w-full">
          {/* Avatar Upload Dropzone */}
          <label className="relative cursor-pointer group flex-shrink-0">
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl overflow-hidden border-4 border-white shadow-md bg-slate-100 relative">
              <img
                src={previewImage || editData.image || assets.profile_placeholder}
                alt="Profile"
                className="w-full h-full object-cover"
              />
              {isEdit && (
                <div className="absolute inset-0 bg-slate-900/60 flex flex-col items-center justify-center text-white transition-opacity group-hover:opacity-100">
                  <Camera className="w-6 h-6 mb-1" />
                  <span className="text-[10px] font-bold">Change Photo</span>
                </div>
              )}
            </div>
            {isEdit && (
              <input
                type="file"
                hidden
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
              />
            )}
          </label>

          <div className="space-y-1.5 flex-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-md inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified Patient Account
              </span>
            </div>

            {isEdit ? (
              <input
                type="text"
                className="text-2xl sm:text-3xl font-extrabold text-slate-900 bg-slate-50 border border-slate-300 rounded-xl px-3 py-1.5 w-full focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                value={editData.name}
                onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              />
            ) : (
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {editData.name}
              </h1>
            )}

            <p className="text-slate-500 text-sm flex items-center justify-center sm:justify-start gap-1.5">
              <Mail className="w-4 h-4 text-slate-400" />
              <span>{editData.email}</span>
            </p>
          </div>
        </div>

        {/* Edit / Save Action Toggle Button */}
        <div className="z-10 flex-shrink-0 w-full sm:w-auto">
          {isEdit ? (
            <div className="flex items-center gap-2">
              <button
                onClick={updateUserProfile}
                disabled={loading}
                className="flex-1 sm:flex-none glass-button text-white font-bold text-xs px-6 py-3 rounded-2xl flex items-center justify-center gap-2 shadow-md"
              >
                <Save className="w-4 h-4" />
                <span>{loading ? "Saving..." : "Save Profile"}</span>
              </button>
              <button
                onClick={() => {
                  setIsEdit(false);
                  setEditData({ ...userData, address: userData.address || { line1: "", line2: "" } });
                  setImage(null);
                }}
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

      {/* Grid of Profile Information Sections */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Contact Information Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <Phone className="w-4 h-4 text-indigo-600" />
            Contact Information
          </h2>

          <div className="space-y-4 text-sm text-left">
            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-1">Email Address</span>
              <p className="font-semibold text-slate-800 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                {editData.email}
              </p>
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-1">Phone Number</span>
              {isEdit ? (
                <input
                  type="text"
                  placeholder="+91 Phone number"
                  className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={editData.phone || ""}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                />
              ) : (
                <p className="font-semibold text-slate-800 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {editData.phone || "Not provided"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Personal Details Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-600" />
            Personal Details
          </h2>

          <div className="space-y-4 text-sm text-left">
            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-1">Gender</span>
              {isEdit ? (
                <select
                  className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={editData.gender || ""}
                  onChange={(e) => setEditData({ ...editData, gender: e.target.value })}
                >
                  <option value="">Not Selected</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              ) : (
                <p className="font-semibold text-slate-800 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {editData.gender || "Not specified"}
                </p>
              )}
            </div>

            <div>
              <span className="text-xs font-semibold text-slate-400 block mb-1">Date of Birth</span>
              {isEdit ? (
                <input
                  type="date"
                  className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={editData.dob || ""}
                  onChange={(e) => setEditData({ ...editData, dob: e.target.value })}
                />
              ) : (
                <p className="font-semibold text-slate-800 bg-slate-50 p-3 rounded-2xl border border-slate-100">
                  {editData.dob || "Not specified"}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Address Card */}
        <div className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-4 md:col-span-2">
          <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-indigo-600" />
            Residential Address
          </h2>

          <div className="space-y-3 text-sm text-left">
            {isEdit ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Address Line 1"
                  className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={editData.address?.line1 || ""}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      address: { ...editData.address, line1: e.target.value },
                    })
                  }
                />
                <input
                  type="text"
                  placeholder="Address Line 2"
                  className="w-full bg-slate-50 border border-slate-300 p-3 rounded-2xl font-semibold text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  value={editData.address?.line2 || ""}
                  onChange={(e) =>
                    setEditData({
                      ...editData,
                      address: { ...editData.address, line2: e.target.value },
                    })
                  }
                />
              </div>
            ) : (
              <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 font-semibold text-slate-800">
                <p>{editData.address?.line1 || "No street address provided"}</p>
                <p className="text-slate-500 text-xs mt-0.5">{editData.address?.line2}</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
};

export default MyProfile;
