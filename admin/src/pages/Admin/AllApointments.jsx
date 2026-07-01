


// import React, { useContext, useEffect } from 'react'
// import { AdminContext } from '../../context/AdminContext'
// import { assets } from '../../assets_admin/assets';

// const AllApointments = () => {

//   const { token, appointments, getAllAppointments, currency } = useContext(AdminContext);

//   const calculateAge = (dob) => {
//     if (!dob) return "-";
//     const today = new Date();
//     const birthDate = new Date(dob);
//     return today.getFullYear() - birthDate.getFullYear();
//   };

//   useEffect(() => {
//     if (token) {
//       getAllAppointments();
//     }
//   }, [token]);

//   return (
//     <div className='w-full max-w-6xl m-5'>
//       <p className='mb-3 text-lg font-medium'>All Appointments</p>

//       <div className='bg-white rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>

//         <div className='hidden sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] py-3 px-6 border-b font-medium'>

//           <p>#</p>
//           <p>Patient</p>
//           <p>Age</p>
//           <p>Date & Time</p>
//           <p>Doctor</p>
//           <p>Fees</p>
//           <p>Action</p>
//         </div>

//         {appointments.map((item, index) => (
//           <div
//             key={index}
//             className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50'
//           >
//             <p className='max-sm:hidden'>{index + 1}</p>

//             <div className='flex items-center gap-2'>
//               <img className='w-8 rounded-full' src={item.userData?.image} alt="" />
//               <p>{item.userData?.name}</p>
//             </div>

//             <p>{calculateAge(item.userData?.dob)}</p>

//             <p>{item.slotDate} | {item.slotTime}</p>

//             <div className='flex items-center gap-2'>
//               <img className='w-8 rounded-full' src={item.docData?.image} alt="" />
//               <p>{item.docData?.name}</p>
//             </div>

//             <p>{currency}{item.amount}</p>
//             <img className='w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
//           </div>
//         ))}

//       </div>
//     </div>
//   )
// }

// export default AllApointments


import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { assets } from '../../assets_admin/assets'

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
    <div className='w-full max-w-6xl m-5'>
      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white rounded text-sm max-h-[80vh] min-h-[60vh] overflow-y-scroll'>

        {/* Header */}
        <div className='hidden sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] py-3 px-6 border-b font-medium'>
          <p>#</p>
          <p>Patient</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Doctor</p>
          <p>Fees</p>
          <p>Action</p>
        </div>

        {/* Rows */}
        {appointments.map((item, index) => (
          <div
            key={index}
            className='flex flex-wrap justify-between max-sm:gap-2 sm:grid sm:grid-cols-[0.5fr_3fr_1fr_3fr_3fr_1fr_1fr] items-center text-gray-500 py-3 px-6 border-b hover:bg-gray-50'
          >
            <p className='max-sm:hidden'>{index + 1}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 rounded-full' src={item.userData?.image} alt="" />
              <p>{item.userData?.name}</p>
            </div>

            <p>{calculateAge(item.userData?.dob)}</p>

            <p>{item.slotDate} | {item.slotTime}</p>

            <div className='flex items-center gap-2'>
              <img className='w-8 rounded-full' src={item.docData?.image} alt="" />
              <p>{item.docData?.name}</p>
            </div>

            <p>{currency}{item.amount}</p>
               {
                item.cancelled ? 
                <p className='text-red-400 text-xs font-medium'>Cancelled</p> :
                <img onClick={()=>cancelAppointment(item._id)}
              className='w-10 cursor-pointer'
              src={assets.cancel_icon}
              alt="cancel"
            />
               }
          </div>
        ))}

      </div>
    </div>
  )
}

export default AllApointments
