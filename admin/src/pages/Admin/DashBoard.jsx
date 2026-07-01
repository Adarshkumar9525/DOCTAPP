import React from 'react'
import { AdminContext } from '../../context/AdminContext'
import { useContext } from 'react'
import { useEffect } from 'react'
import { assets } from '../../assets_admin/assets'


const DashBoard = () => {
  const { getDashData, dashData, token, cancelAppointment} = useContext(AdminContext);

  useEffect(() => {
    if (token) {
      getDashData();
    }
  }, [token]);
  return (
    <div className='m-5'>
     <div className='flex flex-wrap gap-3'>
      <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer,hover:scale-105 transition-all'>
        <img className='w-14' src={assets.doctor_icon} alt="" />
        <div>
          <p>{dashData.doctors}</p>
          <p>Doctors</p>
        </div>
      </div>

      <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer,hover:scale-105 transition-all'>
        <img  className='w-14'src={assets.appointment_icon} alt="" />
        <div>
          <p>{dashData.appointments}</p>
          <p>Appointments</p>
        </div>
      </div>

      <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer,hover:scale-105 transition-all'>
        <img className='w-14' src={assets.patients_icon} alt="" />
        <div>
          <p>{dashData.patients}</p>
          <p>Patients</p>
        </div>
      </div>

     </div>
     <div className='bg-white'>
      <div className='flex items-center gap-2.5 px-4 mt-10 rounded-t border'>
      <img src={assets.list_icon} alt="" />
      <p className='font-semibold'>
        Latest Booking
      </p>
     </div>
     <div className='pt-4 border border-t-0'>
      
        {
  dashData?.latestAppointments?.map((item,index)=>(
    <div key={index} className='flex items-center justify-between px-4 py-2 border-b'>
      <div className='flex items-center gap-3'>
        <img className='w-10 rounded-full' src={item.docData?.image} alt="" />
        <div>
          <p>{item.docData?.name}</p>
          <p className='text-xs text-gray-500'>{item.slotDate}</p>
        </div>
      </div>

      {
        item.cancelled ? 
        <p className='text-red-400 text-xs font-medium'>Cancelled</p> :
        <img onClick={()=>cancelAppointment(item._id)}
          className='w-8 cursor-pointer'
          src={assets.cancel_icon}
          alt="cancel"
        />
      }
    </div>
  ))
}

     </div>
     </div>
    </div>
  )
}

export default DashBoard