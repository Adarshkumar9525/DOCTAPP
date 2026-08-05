import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { motion } from "framer-motion";
import { 
  DollarSign, 
  Calendar, 
  Users, 
  Clock, 
  CheckCircle2, 
  XCircle 
} from "lucide-react";

const DoctorDashboard = () => {
  const { dToken, getDashData, dashData, cancelAppointment, completeAppointment } = useContext(DoctorContext);
  const { currency } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getDashData();
    }
  }, [dToken]);

  if (!dashData) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 max-w-7xl mx-auto text-left"
    >
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Doctor Performance Dashboard
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Overview of earned revenue, total consultations, and upcoming patient bookings.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <motion.div
          whileHover={{ y: -4 }}
          className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
            <DollarSign className="w-7 h-7" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{currency || "₹"}{dashData.earnings || 0}</p>
            <p className="text-xs font-semibold text-slate-500">Total Earnings</p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold">
            <Calendar className="w-7 h-7" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{dashData.appointments || 0}</p>
            <p className="text-xs font-semibold text-slate-500">Total Appointments</p>
          </div>
        </motion.div>

        <motion.div
          whileHover={{ y: -4 }}
          className="bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex items-center gap-5"
        >
          <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <Users className="w-7 h-7" />
          </div>
          <div>
            <p className="text-2xl font-black text-slate-900">{dashData.patients || 0}</p>
            <p className="text-xs font-semibold text-slate-500">Total Patients</p>
          </div>
        </motion.div>
      </div>

      {/* Latest Patient Bookings */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-indigo-600" />
            <h2 className="text-lg font-bold text-slate-900">Recent Patient Appointments</h2>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {dashData?.latestAppointments?.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">No recent bookings</div>
          ) : (
            dashData?.latestAppointments?.map((item, index) => (
              <div
                key={item._id || index}
                className="p-4 sm:p-5 flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <img
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200 bg-slate-100"
                    src={item.userData?.image}
                    alt=""
                  />
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm">{item.userData?.name}</h3>
                    <p className="text-xs text-slate-500">{item.slotDate} | {item.slotTime}</p>
                  </div>
                </div>

                <div>
                  {item.cancelled ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
                      Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                      Completed
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => cancelAppointment(item._id)}
                        className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors"
                        title="Cancel Appointment"
                      >
                        <XCircle className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => completeAppointment(item._id)}
                        className="p-2 text-emerald-500 hover:bg-emerald-50 rounded-xl transition-colors"
                        title="Mark Complete"
                      >
                        <CheckCircle2 className="w-5 h-5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorDashboard;
