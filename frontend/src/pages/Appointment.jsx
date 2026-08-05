import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useParams, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import RelatedDoctors from "../components/RelatedDoctors";
import { toast } from "react-toastify";
import axios from "axios";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BadgeCheck, 
  Clock, 
  Info, 
  Calendar, 
  Sparkles, 
  CheckCircle2, 
  ShieldAlert, 
  Star,
  Award,
  ArrowRight
} from "lucide-react";

const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate();

  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [loading, setLoading] = useState(false);

  /* ================= FETCH DOCTOR ================= */
  useEffect(() => {
    const info = doctors.find((doc) => doc._id === docId);
    setDocInfo(info);
  }, [doctors, docId]);

  /* ================= GENERATE SLOTS ================= */
  const getAvailableSlots = () => {
    if (!docInfo) return;

    setDocSlots([]);
    let today = new Date();

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (today.toDateString() === currentDate.toDateString()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10, 0, 0, 0);
      }

      let timeSlots = [];

      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();

        const slotDate = `${day}_${month}_${year}`;
        const bookedSlots = docInfo?.slots_booked?.[slotDate] || [];
        const isSlotAvailable = !bookedSlots.includes(formattedTime);

        if (isSlotAvailable) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      setDocSlots((prev) => [...prev, timeSlots]);
    }
  };

  useEffect(() => {
    if (docInfo) getAvailableSlots();
  }, [docInfo]);

  /* ================= BOOK APPOINTMENT ================= */
  const bookAppointment = async () => {
    if (!token) {
      toast.warn("Please login to book an appointment");
      return navigate("/login");
    }

    if (!docSlots.length || !docSlots[slotIndex]?.length || !slotTime) {
      return toast.error("Please select a date and time slot");
    }

    setLoading(true);
    try {
      const date = docSlots[slotIndex][0].datetime;
      const slotDate = `${date.getDate()}_${date.getMonth() + 1}_${date.getFullYear()}`;

      const { data } = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getDoctorsData();
        navigate("/my-appointments");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Booking failed. Please try again.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  if (!docInfo) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-10"
    >
      {/* Doctor Overview Hero Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm flex flex-col md:flex-row gap-8 items-start">
        
        {/* Doctor Image Container */}
        <div className="w-full md:w-80 flex-shrink-0 relative rounded-2xl overflow-hidden bg-gradient-to-b from-indigo-50 to-slate-100 aspect-[4/5] sm:aspect-square md:aspect-[4/5] border border-slate-200">
          <img
            className="w-full h-full object-cover object-top"
            src={docInfo.image}
            alt={docInfo.name}
          />
          <div className="absolute top-4 left-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/90 text-white backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              Verified Doctor
            </span>
          </div>
        </div>

        {/* Doctor Info Details */}
        <div className="flex-1 space-y-5 text-left w-full">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {docInfo.name}
              </h1>
              <BadgeCheck className="w-6 h-6 text-indigo-600 fill-indigo-100" />
            </div>

            <div className="flex flex-wrap items-center gap-3 mt-2">
              <span className="text-sm font-semibold text-slate-600">
                {docInfo.degree} — <span className="text-indigo-600 font-bold">{docInfo.speciality}</span>
              </span>
              {docInfo.experience && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  {docInfo.experience} Experience
                </span>
              )}
            </div>
          </div>

          {/* About Section */}
          <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-100 space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-indigo-500" />
              About Medical Specialist
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {docInfo.about || "Dedicated medical practitioner providing compassionate, high-quality patient care and advanced treatment options."}
            </p>
          </div>

          {/* Consultation Fee Badge */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-indigo-50/60 border border-indigo-100">
            <div>
              <p className="text-xs font-medium text-slate-500">Consultation Fee</p>
              <p className="text-2xl font-black text-slate-900">
                {currencySymbol}{docInfo.fee || docInfo.fees}
              </p>
            </div>
            <div className="flex items-center gap-1 text-amber-500 font-bold text-sm bg-white px-3 py-1.5 rounded-xl shadow-sm border border-amber-100">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>4.9 Rating</span>
            </div>
          </div>
        </div>

      </div>

      {/* Date & Time Slot Selection Card */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-600" />
              Select Booking Slot
            </h2>
            <p className="text-slate-500 text-xs mt-1">
              Choose your preferred date and available 30-minute consultation window.
            </p>
          </div>
        </div>

        {/* 7-Day Selector Ribbon */}
        <div className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 1: Choose Date</p>
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar py-2 px-1">
            {docSlots.map((item, index) => {
              const isSelected = slotIndex === index;
              const dateObj = item[0]?.datetime;

              return (
                <button
                  key={index}
                  onClick={() => {
                    setSlotIndex(index);
                    setSlotTime("");
                  }}
                  className={`flex flex-col items-center justify-center min-w-[4.5rem] py-4 rounded-2xl text-center transition-all duration-300 flex-shrink-0 cursor-pointer ${
                    isSelected
                      ? "bg-indigo-600 text-white shadow-xl shadow-indigo-500/25 scale-105"
                      : "bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span className="text-xs font-semibold opacity-80 uppercase">
                    {dateObj && daysOfWeek[dateObj.getDay()]}
                  </span>
                  <span className="text-xl font-extrabold mt-1">
                    {dateObj && dateObj.getDate()}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slot Picker Grid */}
        <div className="space-y-3 pt-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Step 2: Choose Time Window</p>
          {docSlots[slotIndex]?.length === 0 ? (
            <p className="text-sm font-semibold text-rose-500 py-4 bg-rose-50 rounded-2xl text-center border border-rose-100">
              No slots available on this date. Please select another day.
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              {docSlots[slotIndex]?.map((item, index) => {
                const isSelected = item.time === slotTime;
                return (
                  <button
                    key={index}
                    onClick={() => setSlotTime(item.time)}
                    className={`px-5 py-2.5 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-500/20 scale-105"
                        : "bg-slate-50 text-slate-600 border border-slate-200 hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200"
                    }`}
                  >
                    {item.time}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Booking CTA Button */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left w-full sm:w-auto">
            <span className="text-xs text-slate-500 block font-medium">Selected Window</span>
            <span className="text-sm font-bold text-slate-900">
              {slotTime ? `${daysOfWeek[docSlots[slotIndex]?.[0]?.datetime.getDay()]}, ${docSlots[slotIndex]?.[0]?.datetime.getDate()} @ ${slotTime}` : "No slot selected"}
            </span>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading || !slotTime}
            onClick={bookAppointment}
            className={`w-full sm:w-auto glass-button text-white font-bold text-sm px-10 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 ${
              !slotTime ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Confirm & Book Appointment</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </motion.button>
        </div>

      </div>

      {/* Related Doctors Section */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </motion.div>
  );
};

export default Appointment;
