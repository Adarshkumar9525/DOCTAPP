
// import React, { useContext } from 'react';
// import Login from './pages/Login';
// import { AdminContext } from './context/AdminContext';
// import Navbar from './components/Navbar';
// import { Route, Routes } from 'react-router-dom';
// import SideBar from './components/SideBar';
// import DashBoard from './pages/Admin/DashBoard';
// import AddDoctor from './pages/Admin/AddDoctor';
// import DoctorList from './pages/Admin/DoctorList';
// import AllApointments from './pages/Admin/AllApointments';
// import { Toaster } from 'react-hot-toast';
// import { DoctorContext } from "./context/DoctorContext";
// import DoctorProfile from './pages/Doctor/DoctorProfile';
// import DoctorDashboard from './pages/Doctor/DoctorDashboard';
// import DoctorAppointment from './pages/Doctor/DoctorAppointment';
// import { Navigate } from "react-router-dom";



// const App = () => {
//   const { token } = useContext(AdminContext);
//   const {dToken} = useContext(DoctorContext);
//   return (
//     <>
//       <Toaster position="top-right" />

//       {token || dToken ? (
//         <div className='bg-[#f8f9fd]'>
//           <Navbar />
//           <div className='flex items-start'>
//             <SideBar />
//             <Routes>
//               {/* <Route path='/' element={<></>} /> */}

//               <Route 
//   path='/' 
//   element={
//     token 
//       ? <Navigate to="/admin-dashboard" /> 
//       : dToken 
//         ? <Navigate to="/doctor-dashboard" /> 
//         : <Login />
//   } 
// />

//               <Route path='/admin-dashboard' element={<DashBoard />} />
//               <Route path='/admin/add-doctor' element={<AddDoctor />} />
//               <Route path='/admin/doctor-list' element={<DoctorList />} />
//               <Route path='/admin/all-appointments' element={<AllApointments />} />

//               {/* ////doctor routes */}
//               <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
//               <Route path='/doctor-appointment' element={<DoctorAppointment />} />
//               <Route path='/doctor-profile' element={<DoctorProfile />} />
              
//             </Routes>
//           </div>
//         </div>
//       ) : (
//         <Login />
//       )}
//     </>
//   );
// };

// export default App;   // ✅ MUST BE PRESENT


// import React, { useContext } from 'react';
// import Login from './pages/Login';
// import { AdminContext } from './context/AdminContext';
// import { DoctorContext } from "./context/DoctorContext";
// import Navbar from './components/Navbar';
// import { Route, Routes, Navigate } from 'react-router-dom';
// import SideBar from './components/SideBar';
// import DashBoard from './pages/Admin/DashBoard';
// import AddDoctor from './pages/Admin/AddDoctor';
// import DoctorList from './pages/Admin/DoctorList';
// import AllApointments from './pages/Admin/AllApointments';
// import DoctorProfile from './pages/Doctor/DoctorProfile';
// import DoctorDashboard from './pages/Doctor/DoctorDashboard';
// import DoctorAppointment from './pages/Doctor/DoctorAppointment';
// import { Toaster } from 'react-hot-toast';

// const App = () => {

//   const { token } = useContext(AdminContext);
//   const { dToken } = useContext(DoctorContext);

//   // ❌ No login
//   if (!token && !dToken) {
//     return <Login />
//   }

//   return (
//     <>
//       <Toaster position="top-right" />

//       <div className='bg-[#f8f9fd]'>
//         <Navbar />
//         <div className='flex items-start'>
//           <SideBar />

//           <Routes>

//             {/* ⭐ ADMIN ROUTES */}
//             {token && (
//               <>
//                 <Route path="/" element={<Navigate to="/admin-dashboard" />} />
//                 <Route path='/admin-dashboard' element={<DashBoard />} />
//                 <Route path='/admin/add-doctor' element={<AddDoctor />} />
//                 <Route path='/admin/doctor-list' element={<DoctorList />} />
//                 <Route path='/admin/all-appointments' element={<AllApointments />} />
//               </>
//             )}

//             {/* ⭐ DOCTOR ROUTES */}
//             {dToken && (
//               <>
//                 <Route path="/" element={<Navigate to="/doctor-dashboard" />} />
//                 <Route path='/doctor-dashboard' element={<DoctorDashboard />} />
//                 <Route path='/doctor-appointment' element={<DoctorAppointment />} />
//                 <Route path='/doctor-profile' element={<DoctorProfile />} />
//               </>
//             )}

//           </Routes>
//         </div>
//       </div>
//     </>
//   );
// };

// export default App;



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
import AppContextProvider from './context/AppContext';

const App = () => {

  const { token } = useContext(AdminContext);
  const { dToken } = useContext(DoctorContext);

  // ⭐ ROLE PRIORITY LOGIC
  const doctorLoggedIn = !!dToken;
  const adminLoggedIn = !!token && !dToken;

  // ❌ No login
  if (!doctorLoggedIn && !adminLoggedIn) {
    return <Login />
  }

  return (
    <>
      <Toaster position="top-right" />

      <div className='bg-[#f8f9fd]'>
        <Navbar />
        <div className='flex items-start'>
          <SideBar />

          <Routes>

            {/* ⭐ DOCTOR ROUTES FIRST (Highest Priority) */}
            {doctorLoggedIn && (
              <>
                <Route path="/" element={<Navigate to="/doctor-dashboard" />} />
                <Route path="/doctor-dashboard" element={<DoctorDashboard />} />
                <Route path="/doctor-appointment" element={<DoctorAppointment />} />
                <Route path="/doctor-profile" element={<DoctorProfile />} />
              </>
            )}

            {/* ⭐ ADMIN ROUTES */}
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
        </div>
      </div>
    </>
  );
};

export default App;
