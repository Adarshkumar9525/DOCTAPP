


import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets_admin/assets";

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
    <div className="m-5">

      {/* CARDS */}
      <div className='flex flex-wrap gap-3'>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border'>
          <img className='w-14' src={assets.earning_icon} alt="" />
          <div>
            <p className="text-xl font-semibold">{currency}{dashData.earnings}</p>
            <p>Earnings</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border'>
          <img className='w-14' src={assets.appointment_icon} alt="" />
          <div>
            <p className="text-xl font-semibold">{dashData.appointments}</p>
            <p>Appointments</p>
          </div>
        </div>

        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border'>
          <img className='w-14' src={assets.patients_icon} alt="" />
          <div>
            <p className="text-xl font-semibold">{dashData.patients}</p>
            <p>Patients</p>
          </div>
        </div>
      </div>

      {/* LATEST BOOKINGS */}
      <div className='bg-white mt-10'>
        <div className='flex items-center gap-2 px-4 py-3 border rounded-t'>
          <img src={assets.list_icon} alt="" />
          <p className='font-semibold'>Latest Booking</p>
        </div>

        <div className='border border-t-0'>
          {dashData?.latestAppointments?.map((item,index)=>(
            <div key={index} className='flex items-center justify-between px-4 py-3 border-b'>
              <div className='flex items-center gap-3'>
                <img className='w-10 rounded-full' src={item.userData.image} alt="" />
                <div>
                  <p>{item.userData.name}</p>
                  <p className='text-xs text-gray-500'>{item.slotDate}</p>
                </div>
              </div>

              {item.cancelled ? (
                <p className="text-red-500 font-semibold">Cancelled</p>
              ) : item.isCompleted ? (
                <p className="text-green-500 font-semibold">Completed</p>
              ) : (
                <div className='flex gap-2'>
                  <img
                    onClick={() => cancelAppointment(item._id)}
                    className='w-10 cursor-pointer'
                    src={assets.cancel_icon}
                    alt="cancel"
                  />
                  <img
                    onClick={() => completeAppointment(item._id)}
                    className='w-10 cursor-pointer'
                    src={assets.tick_icon}
                    alt="complete"
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default DoctorDashboard;
