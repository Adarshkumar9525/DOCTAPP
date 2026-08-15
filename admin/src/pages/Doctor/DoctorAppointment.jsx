import React, { useContext, useEffect } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, XCircle, CreditCard, DollarSign } from 'lucide-react';

const DoctorAppointment = () => {
  const { dToken, appointments, getAppointments, completeAppointment, cancelAppointment } = useContext(DoctorContext);
  const { calculateAge, currency, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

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
            My Consultation Schedule
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage your patient appointments and update consultation status in real-time.
          </p>
        </div>
        <span className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100 self-start sm:self-auto">
          Total Bookings: {appointments.length}
        </span>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
        
        {/* Header */}
        <div className="hidden sm:grid sm:grid-cols-[0.5fr_3fr_1.5fr_1fr_2.5fr_1fr_1.5fr] py-4 px-6 bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <p>#</p>
          <p>Patient</p>
          <p>Payment Mode</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fee</p>
          <p className="text-right">Action</p>
        </div>

        {/* Data Rows */}
        <div className="divide-y divide-slate-100">
          {appointments.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">No patient appointments scheduled</div>
          ) : (
            appointments.map((item, index) => (
              <div
                key={item._id || index}
                className="flex flex-col sm:grid sm:grid-cols-[0.5fr_3fr_1.5fr_1fr_2.5fr_1fr_1.5fr] items-start sm:items-center p-4 sm:px-6 hover:bg-slate-50/80 transition-colors text-sm text-slate-700 gap-3 sm:gap-0"
              >
                <p className="font-bold text-slate-400 max-sm:hidden">{index + 1}</p>

                {/* Patient */}
                <div className="flex items-center gap-3">
                  <img
                    className="w-10 h-10 rounded-2xl object-cover border border-slate-200 bg-slate-100"
                    src={item.userData?.image}
                    alt=""
                  />
                  <div>
                    <p className="font-bold text-slate-900">{item.userData?.name || "Patient"}</p>
                  </div>
                </div>

                <div>
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    (item.payment || item.Payment) 
                      ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' 
                      : 'bg-amber-50 text-amber-600 border border-amber-200'
                  }`}>
                    {(item.payment || item.Payment) ? 'Online Paid' : 'Cash on Visit'}
                  </span>
                </div>

                <p className="text-xs font-semibold text-slate-600">
                  <span className="sm:hidden text-slate-400 font-normal">Age: </span>
                  {calculateAge ? calculateAge(item.userData?.dob) : "-"}
                </p>

                <p className="text-xs font-medium text-slate-600">
                  {slotDateFormat ? slotDateFormat(item.slotDate) : item.slotDate} | <span className="font-bold text-indigo-600">{item.slotTime}</span>
                </p>

                <p className="font-extrabold text-slate-900 text-sm">
                  {currency || "₹"}{item.amount}
                </p>

                {/* Status Action */}
                <div className="sm:text-right w-full sm:w-auto">
                  {item.cancelled ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-rose-50 text-rose-600 border border-rose-200">
                      Cancelled
                    </span>
                  ) : item.isCompleted ? (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-600 border border-emerald-200">
                      Completed
                    </span>
                  ) : (
                    <div className="flex items-center justify-end gap-2">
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

export default DoctorAppointment;
