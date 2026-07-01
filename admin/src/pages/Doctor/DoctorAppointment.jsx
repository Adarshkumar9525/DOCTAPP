

import React, { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets_admin/assets'
const DoctorAppointment = () => {

  const { dToken, appointments, getAppointments, completeAppointment, cancelAppointment } = useContext(DoctorContext);
  const { calculateAge, currency,slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  return (
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] min-h-[50vh] overflow-y-scroll'>

        {/* HEADER */}
        <div className='hidden sm:grid sm:grid-cols-[0.5fr_3fr_1fr_1fr_2fr_1fr_1fr] py-3 px-6 border-b font-medium'>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {/* DATA */}
        {appointments.map((item, index) => (
          <div key={index} className='hidden sm:grid sm:grid-cols-[0.5fr_3fr_1fr_1fr_2fr_1fr_1fr] py-3 px-6 border-b items-center'>

            <p>{index + 1}</p>

            {/* Patient */}
            <div className='flex items-center gap-2'>
              <img className='w-8 h-8 rounded-full' src={item.userData?.image} alt="" />
              <p>{item.userData?.name}</p>
            </div>

          
            <p>
              {item.payment ? 'Online' : 'Cash'}
            </p>

          
            <p>{calculateAge(item.userData?.dob)}</p>

          
            <p>{slotDateFormat(item.slotDate)},{item.slotTime}</p>

            <p>{currency}{item.amount}</p>

            
            {/* {
              item.cancelled 
              ? <p>cancelled</p>
              : item.isCompleted 
              ? <p>Completed</p>
              :<div className='flex'>
              <img onClick={() => cancelAppointment(item._id)} className='w-10 cursor-pointer' src={assets.cancel_icon} alt="cancel" />
              <img onClick={() => completeAppointment(item._id)} className='w-10 cursor-pointer' src={assets.tick_icon} alt="complete" />
            </div> 
            } */}

            {
  item.cancelled ? (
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
  )
}

            
          </div>
        ))}

      </div>
    </div>
  )
}

export default DoctorAppointment
