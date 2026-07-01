
import React, { useContext } from 'react'
import { NavLink } from 'react-router-dom'
import { AdminContext } from '../context/AdminContext'
import { assets } from '../assets_admin/assets'
import { DoctorContext } from '../context/DoctorContext';



const SideBar = () => {

  const { token } = useContext(AdminContext)
  const {dToken} = useContext(DoctorContext)
  // if (!token) return null

  return (
    <div className=" border-r min-h-screen bg-white">
        {  token && 
      <ul className="mt-5 text-[#515151]">

        <NavLink to="/admin-dashboard" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.home_icon} className="w-5" />
          <p className='hidden md:block'>Dashboard</p>
        </NavLink>

        <NavLink to="/admin/all-appointments" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.appointment_icon} className="w-5" />
          <p className='hidden md:block'>Appointments</p>
        </NavLink>

        <NavLink to="/admin/add-doctor" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.add_icon} className="w-5" />
          <p  className='hidden md:block'>Add Doctor</p>
        </NavLink>

        <NavLink to="/admin/doctor-list" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.people_icon} className="w-5" />
          <p className='hidden md:block'>Doctor List</p>
        </NavLink>

      </ul>
      }

      {  dToken && 
      <ul className="mt-5 text-[#515151]">

        <NavLink to="/doctor-dashboard" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.home_icon} className="w-5" />
          <p className='hidden md:block'>Dashboard</p>
        </NavLink>

        <NavLink to="/doctor-appointment" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.appointment_icon} className="w-5" />
          <p  className='hidden md:block'>Appointments</p>
        </NavLink>

        <NavLink to="/doctor-profile" className={({ isActive }) => `flex items-center gap-3 p-2.5 px-3 md:px-9 md:min-w-72 cursor-pointer rounded hover:bg-indigo-50 ${isActive ? 'bg-indigo-100 border-r-4 border-[#5F6FFF]' : ''}`}>
          <img src={assets.people_icon} className="w-5" />
          <p className='hidden md:block'>Profile</p>
        </NavLink>

      </ul>
      }
    </div>
  )
}

export default SideBar
