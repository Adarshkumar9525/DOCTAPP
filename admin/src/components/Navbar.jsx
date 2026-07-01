
// import React, { useContext } from 'react'
// import { assets } from '../assets_admin/assets'


// import { AdminContext } from '../context/AdminContext'
// import { use } from 'react'
// import { useNavigate } from 'react-router-dom'



// const Navbar = () => {

//   // ✅ FIXED HERE
//   const { token, setToken } = useContext(AdminContext)
//   const { dToken, logoutDoctor } = useContext(DoctorContext);

//   const navigate = useNavigate()
//   const logout = () => {
//     navigate('/')
//     setToken('')
//     localStorage.removeItem('adminToken')
//   }

//   return (
//     <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      
//       <div className='flex items-center gap-2 text-xs'>
//         <img
//           className='w-36 sm:w-40 cursor-pointer'
//           src={assets.admin_logo}
//           alt="Admin Logo"
//         />
//         <p className='border px-2.5 rounded-full border-gray-500 text-gray-600'>
//           {token ? 'Admin' : 'Doctor'}
//         </p>
//       </div>

//       {token && (
//         <button
//           onClick={logout}
//           className='bg-[#5F6FFF] text-white text-sm px-10 py-2 rounded-full'
//         >
//           Logout
//         </button>

        
        
//       )}
   
//     </div>
//   )
// }

// export default Navbar


// import React, { useContext } from 'react'
// import { assets } from '../assets_admin/assets'
// import { AdminContext } from '../context/AdminContext'
// import { DoctorContext } from "../context/DoctorContext"
// import { useNavigate } from 'react-router-dom'

// const Navbar = () => {

// const { token, setToken } = useContext(AdminContext)

//   const { dToken, logoutDoctor } = useContext(DoctorContext)

//   const navigate = useNavigate()

  
//  const logoutAdmin = () => {
//   navigate('/')
//   setToken('')
//   localStorage.removeItem('aToken')

//   // ⭐ doctor token bhi clear karo
//   localStorage.removeItem('dToken')
// }



//   return (
//     <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      
//       <div className='flex items-center gap-2 text-xs'>
//         <img
//           className='w-36 sm:w-40 cursor-pointer'
//           src={assets.admin_logo}
//           alt="Admin Logo"
//         />
//         <p className='border px-2.5 rounded-full border-gray-500 text-gray-600'>
//           {token ? 'Admin' : 'Doctor'}
//         </p>
//       </div>

//       {/* ADMIN LOGOUT */}
//       {token && (
//         <button
//           onClick={logoutAdmin}
//           className='bg-[#5F6FFF] text-white text-sm px-10 py-2 rounded-full'
//         >
//           Logout
//         </button>
//       )}

//       {/* DOCTOR LOGOUT */}
//       {dToken && (
//         <button
//           onClick={logoutDoctor}
//           className='bg-blue-500 text-white text-sm px-10 py-2 rounded-full'
//         >
//           Doctor Logout
//         </button>
//       )}

//     </div>
//   )
// }

// export default Navbar


import React, { useContext } from 'react'
import { assets } from '../assets_admin/assets'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from "../context/DoctorContext"
import { useNavigate } from 'react-router-dom'

const Navbar = () => {

  const { token, setToken } = useContext(AdminContext)
  const { dToken, setDToken } = useContext(DoctorContext)

  const navigate = useNavigate()

  // ADMIN LOGOUT
  const logoutAdmin = () => {
    localStorage.removeItem('aToken')
    localStorage.removeItem('dToken')   // safety
    setToken('')
    setDToken('')
    navigate('/')
  }

  // DOCTOR LOGOUT
  const logoutDoctor = () => {
    localStorage.removeItem('dToken')
    localStorage.removeItem('aToken')   // safety
    setDToken('')
    setToken('')
    navigate('/')
  }

  return (
    <div className='flex justify-between items-center px-4 sm:px-10 py-3 border-b bg-white'>
      
      <div className='flex items-center gap-2 text-xs'>
        <img className='w-36 sm:w-40 cursor-pointer' src={assets.admin_logo} alt="" />

        {(token || dToken) && (
          <p className='border px-2.5 rounded-full border-gray-500 text-gray-600'>
            {token ? 'Admin' : 'Doctor'}
          </p>
        )}
      </div>

      {/* ⭐ ONLY ONE BUTTON WILL SHOW */}
      {token ? (
        <button
          onClick={logoutAdmin}
          className='bg-[#5F6FFF] text-white text-sm px-10 py-2 rounded-full'
        >
          Logout
        </button>
      ) : dToken ? (
        <button
          onClick={logoutDoctor}
          className='bg-blue-500 text-white text-sm px-10 py-2 rounded-full'
        >
          Doctor Logout
        </button>
      ) : null}

    </div>
  )
}

export default Navbar

