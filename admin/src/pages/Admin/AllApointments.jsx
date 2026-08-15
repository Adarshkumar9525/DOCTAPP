import React, { useContext, useEffect } from 'react';
import { AdminContext } from '../../context/AdminContext';
import { motion } from 'framer-motion';
import { Calendar, Clock, XCircle, User } from 'lucide-react';

const AllApointments = () => {
  const { token, appointments, getAllAppointments, currency, cancelAppointment } = useContext(AdminContext);

  const calculateAge = (dob) => {
    if (!dob) return "-";
    const today = new Date();
    const birthDate = new Date(dob);
    return today.getFullYear() - birthDate.getFullYear();
  };

  useEffect(() => {
    if (token) {
      getAllAppointments();
    }
  }, [token]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 max-w-7xl mx-auto text-left"
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Calendar className="w-7 h-7 text-indigo-600" />
            All Patient Appointments
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Global management view of all booked consultations across all registered doctors.
          </p>
        </div>
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 self-start sm:self-auto">
          Total Bookings: {appointments.length}
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        
        {/* Table Header */}
        <div className="hidden sm:grid sm:grid-cols-[0.5fr_2.5fr_1fr_2.5fr_2.5fr_1fr_1fr] py-4 px-6 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p className="text-right">Action</p>
        </div>

        {/* Rows */}
        <div className="divide-y divide-slate-100">
          {appointments.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">No appointments scheduled</div>
          ) : (
            appointments.map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-col sm:grid sm:grid-cols-[0.5fr_2.5fr_1fr_2.5fr_2.5fr_1fr_1fr] items-start sm:items-center p-4 sm:px-6 hover:bg-slate-50/80 transition-colors text-sm text-slate-700 gap-3 sm:gap-0"
              >
                <p className="font-bold text-slate-400 max-sm:hidden">{index + 1}</p>

                {/* Patient */}
                <div className="flex items-center gap-3">
                  <img
                    className="w-9 h-9 rounded-xl object-cover border border-slate-200 bg-slate-100"
                    src={item.userData?.image}
                    alt=""
                  />
                  <div>
                    <p className="font-bold text-slate-900">{item.userData?.name || "Patient"}</p>
                  </div>
                </div>

                <p className="text-xs font-semibold text-slate-600">
                  <span className="sm:hidden text-slate-400 font-normal">Age: </span>
                  {calculateAge(item.userData?.dob)}
                </p>

                <p className="text-xs font-medium text-slate-600">
                  {item.slotDate} | <span className="font-bold text-indigo-600">{item.slotTime}</span>
                </p>

                {/* Doctor */}
                <div className="flex items-center gap-3">
                  <img
                    className="w-9 h-9 rounded-xl object-cover border border-slate-200 bg-slate-100"
                    src={item.docData?.image}
                    alt=""
                  />
                  <div>
                    <p className="font-bold text-slate-900 text-xs">{item.docData?.name}</p>
                    <p className="text-[10px] font-semibold text-indigo-600">{item.docData?.speciality}</p>
                  </div>
                </div>

                <div>
                  <p className="font-extrabold text-slate-900 text-sm">
                    {currency || "₹"}{item.amount}
                  </p>
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold mt-0.5 ${
                    (item.payment || item.Payment)
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                      : 'bg-amber-50 text-amber-600 border border-amber-200'
                  }`}>
                    {(item.payment || item.Payment) ? 'Paid Online' : 'Cash on Visit'}
                  </span>
                </div>

                {/* Action */}
                <div className="sm:text-right w-full sm:w-auto">
                  {item.cancelled ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
                      Cancelled
                    </span>
                  ) : (
                    <button
                      onClick={() => cancelAppointment(item._id)}
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-xl transition-colors inline-flex items-center gap-1 text-xs font-bold"
                      title="Cancel Appointment"
                    >
                      <XCircle className="w-5 h-5" />
                      <span className="sm:hidden">Cancel</span>
                    </button>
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

export default AllApointments;
