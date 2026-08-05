import React, { useContext } from 'react';
import { NavLink } from 'react-router-dom';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import { 
  LayoutDashboard, 
  Calendar, 
  UserPlus, 
  Users, 
  User 
} from 'lucide-react';

const SideBar = () => {
  const { token } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  const adminNavItems = [
    { path: '/admin-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/all-appointments', label: 'Appointments', icon: Calendar },
    { path: '/admin/add-doctor', label: 'Add Doctor', icon: UserPlus },
    { path: '/admin/doctor-list', label: 'Doctor List', icon: Users },
  ];

  const doctorNavItems = [
    { path: '/doctor-dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/doctor-appointment', label: 'Appointments', icon: Calendar },
    { path: '/doctor-profile', label: 'Profile', icon: User },
  ];

  const currentNavItems = token ? adminNavItems : dToken ? doctorNavItems : [];

  if (currentNavItems.length === 0) return null;

  return (
    <aside className="sticky top-20 h-[calc(100vh-80px)] glass-sidebar w-16 md:w-64 flex-shrink-0 p-3 sm:p-4 space-y-2">
      <div className="space-y-1">
        {currentNavItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3.5 px-3.5 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/25"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span className="hidden md:block truncate">{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </aside>
  );
};

export default SideBar;
