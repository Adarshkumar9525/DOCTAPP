import React, { useContext } from 'react';
import Login from './pages/Login';
import { AdminContext } from './context/AdminContext';
import { DoctorContext } from "./context/DoctorContext";
import Navbar from './components/Navbar';
import { Route, Routes, Navigate } from 'react-router-dom';
import SideBar from './components/SideBar';
import DashBoard from './pages/Admin/DashBoard';
import AddDoctor from './pages/Admin/AddDoctor';
import DoctorList from './pages/Admin/DoctorList';
import AllApointments from './pages/Admin/AllApointments';
import DoctorProfile from './pages/Doctor/DoctorProfile';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorAppointment from './pages/Doctor/DoctorAppointment';
import { Toaster } from 'react-hot-toast';

const App = () => {
  const { token } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  const doctorLoggedIn = !!dToken;
  const adminLoggedIn = !!token && !dToken;

  if (!doctorLoggedIn && !adminLoggedIn) {
    return <Login />;
  }

  return (
    <div className='min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-500 selection:text-white'>
      <Toaster 
        position="top-right" 
        toastOptions={{
          style: {
            borderRadius: '16px',
            background: '#0f172a',
            color: '#fff',
            fontSize: '13px',
            fontWeight: '600'
          }
        }}
      />

      <Navbar />
      
      <div className='flex flex-1 items-start w-full relative'>
        <SideBar />
        
        <main className='flex-1 p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-80px)] overflow-x-hidden'>
          <Routes>
            {doctorLoggedIn && (
              <>
                <Route path="/" element={<Navigate to="/doctor-dashboard" />} />
                <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
                <Route path="/doctor-appointment" element={<DoctorAppointment />} />
                <Route path="/doctor-profile" element={<DoctorProfile />} />
              </>
            )}

            {adminLoggedIn && (
              <>
                <Route path="/" element={<Navigate to="/admin-dashboard" />} />
                <Route path="/admin-dashboard" element={<DashBoard />} />
                <Route path="/admin/add-doctor" element={<AddDoctor />} />
                <Route path="/admin/doctor-list" element={<DoctorList />} />
                <Route path="/admin/all-appointments" element={<AllApointments />} />
              </>
            )}
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default App;
