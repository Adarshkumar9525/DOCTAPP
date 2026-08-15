import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  MapPin, 
  CreditCard, 
  XCircle, 
  CheckCircle2, 
  UserCheck, 
  AlertCircle,
  PlusCircle
} from "lucide-react";

const MyAppointment = () => {
  const { backendUrl, token, getDoctorsData, currencySymbol } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const [filterTab, setFilterTab] = useState("all");
  const navigate = useNavigate();

  const months = ["", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const slotDataFormat = (slotDate) => {
    if (!slotDate) return "";
    const dateArray = slotDate.split("_");
    return dateArray[0] + " " + months[Number(dateArray[1])] + " " + dateArray[2];
  };

  /* ================= GET APPOINTMENTS ================= */
  const getAppointments = async () => {
    try {
      if (!backendUrl) return toast.error("Backend URL missing");
      if (!token) return toast.error("User not logged in");

      const { data } = await axios.get(
        `${backendUrl}/api/user/appointments`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        setAppointments(data.appointments.reverse());
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to load appointments");
    }
  };

  /* ================= CANCEL APPOINTMENT ================= */
  const cancelAppointment = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/user/cancel-appointment`,
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getAppointments();
        getDoctorsData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Cancel failed");
    }
  };

  /* ================= RAZORPAY POPUP ================= */
  const initpay = (order, appointmentId) => {
    const options = {
      key: import.meta.env.VITE_RAZORPAY_KEY_ID,
      amount: order.amount,
      currency: order.currency,
      name: "Doctapp",
      description: "Doctor Appointment Fee",
      order_id: order.id,
      receipt: order.receipt,

      handler: async (response) => {
        try {
          const { data } = await axios.post(
            backendUrl + "/api/user/verifyRazorpay",
            {
              appointmentId,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
            },
            { headers: { Authorization: `Bearer ${token}` } }
          );

          if (data.success) {
            toast.success("Payment Successful 🎉");
            getAppointments();
            navigate("/my-appointments");
          } else {
            toast.error("Payment verification failed");
          }
        } catch (error) {
          console.log(error);
          toast.error("Payment verification failed");
        }
      },

      theme: { color: "#4f46e5" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  /* ================= CREATE ORDER ================= */
  const appointmentRozerpay = async (appointmentId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/user/payment-razorpay",
        { appointmentId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        initpay(data.order, appointmentId);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Payment failed");
    }
  };

  useEffect(() => {
    if (token && backendUrl) getAppointments();
  }, [token, backendUrl]);

  /* Filter logic */
  const filteredAppointments = appointments.filter((item) => {
    if (filterTab === "upcoming") return !item.cancelled && !item.isCompleted;
    if (filterTab === "completed") return item.isCompleted || ((item.payment || item.Payment) && !item.cancelled);
    if (filterTab === "cancelled") return item.cancelled;
    return true;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Header & Filter Tabs */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            My Appointments
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Track and manage your upcoming consultations and medical history.
          </p>
        </div>

        {/* Tab Filter */}
        <div className="flex bg-slate-100 p-1 rounded-2xl border border-slate-200/60 self-start sm:self-auto">
          <button
            onClick={() => setFilterTab("all")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterTab === "all"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            All ({appointments.length})
          </button>
          <button
            onClick={() => setFilterTab("upcoming")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterTab === "upcoming"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Upcoming
          </button>
          <button
            onClick={() => setFilterTab("cancelled")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              filterTab === "cancelled"
                ? "bg-white text-indigo-600 shadow-sm"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            Cancelled
          </button>
        </div>
      </div>

      {/* Appointments List */}
      {filteredAppointments.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm space-y-4">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center mx-auto">
            <Calendar className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-slate-800">No Appointments Found</h3>
          <p className="text-slate-500 text-sm max-w-sm mx-auto">
            You don't have any appointments listed under this category.
          </p>
          <button
            onClick={() => navigate("/doctors")}
            className="glass-button text-white font-semibold text-sm px-6 py-2.5 rounded-full inline-flex items-center gap-2"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Book New Appointment</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAppointments.map((item, index) => (
            <motion.div
              key={item._id || index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.04 }}
              className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6"
            >
              {/* Doctor Info Group */}
              <div className="flex items-start sm:items-center gap-4 w-full sm:w-auto">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-slate-100 flex-shrink-0 border border-slate-200">
                  <img
                    className="w-full h-full object-cover object-top"
                    src={item.docData?.image}
                    alt={item.docData?.name}
                  />
                </div>

                <div className="space-y-1 text-left">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded">
                    {item.docData?.speciality}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    {item.docData?.name}
                  </h3>
                  
                  {item.docData?.address && (
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      <span>{item.docData.address.line1}, {item.docData.address.line2}</span>
                    </p>
                  )}

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 mt-1">
                    <Calendar className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{slotDataFormat(item.slotDate)}</span>
                    <span className="text-slate-300">|</span>
                    <Clock className="w-3.5 h-3.5 text-indigo-500" />
                    <span>{item.slotTime}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons Column */}
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                {!item.cancelled && (item.payment || item.Payment) && (
                  <div className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 text-sm font-bold">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                    <span>Paid</span>
                  </div>
                )}

                {!item.cancelled && !(item.payment || item.Payment) && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => appointmentRozerpay(item._id)}
                    className="w-full sm:w-auto glass-button text-white text-xs font-bold px-6 py-2.5 rounded-2xl flex items-center justify-center gap-2"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Pay Online</span>
                  </motion.button>
                )}

                {!item.cancelled && (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => cancelAppointment(item._id)}
                    className="w-full sm:w-auto text-xs font-bold px-6 py-2.5 rounded-2xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-all flex items-center justify-center gap-2"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Cancel Appointment</span>
                  </motion.button>
                )}

                {item.cancelled && (
                  <div className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200 text-xs font-bold">
                    <AlertCircle className="w-4 h-4 text-rose-500" />
                    <span>Appointment Cancelled</span>
                  </div>
                )}
              </div>

            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
};

export default MyAppointment;
