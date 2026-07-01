
// import React, { useState,useContext} from 'react'
// import { NavLink, useNavigate } from 'react-router-dom'
// import { assets } from '../assets/assets'
// import { AppContext } from "../context/AppContext.jsx";



// const Navbar = () => {
//   const navigate = useNavigate()
//  const {token,setToken,userData} = useContext(AppContext)

//   const [showMenu, setShowMenu] = useState(false)
//    const logout = ()=>{
//     setToken('false')
//     localStorage.removeItem('token')
//    }

//   const navItem = (to, label) => (
//     <NavLink
//       to={to}
//       className={({ isActive }) =>
//         `group py-1 block text-center font-medium`
//       }
//     >
//       {({ isActive }) => (
//         <>
//           {label}
//           <hr
//             className={`border-none h-0.5 bg-primary w-3/5 m-auto 
//             ${isActive ? 'block' : 'hidden group-hover:block'}`}
//           />
//         </>
//       )}
//     </NavLink>
//   )

//   return (
//     <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-[#f3f4f6]">

//       {/* Logo */}
//       <img
//         onClick={() => navigate('/')}
//         className="w-44 cursor-pointer"
//         src={assets.logo}
//         alt="logo"
//       />

//       {/* Desktop Menu */}
//       <ul className="hidden md:flex items-start gap-5">
//         <li>{navItem('/', 'Home')}</li>
//         <li>{navItem('/doctors', 'All Doctors')}</li>
//         <li>{navItem('/about', 'About')}</li>
//         <li>{navItem('/contact', 'Contact')}</li>
//       </ul>

//       {/* Right Section */}
//       <div className="flex items-center gap-4">

//         {token && userData ? (
//           <div className="flex items-center gap-2 cursor-pointer group relative">
//             <img className="w-8 rounded-full" src={userData.image} alt="" />
//             <img className="w-2.5" src={assets.dropdown_icon} alt="" />

//             <div className="absolute right-0 top-0 pt-14 hidden group-hover:block z-20">
//               <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 text-gray-600">
//                 <p onClick={() => navigate('/my-profile')} className="hover:text-black cursor-pointer">
//                   My Profile
//                 </p>
//                 <p onClick={() => navigate('/my-appointments')} className="hover:text-black cursor-pointer">
//                   My Appointments
//                 </p>
//                 <p onClick={logout} className="hover:text-black cursor-pointer">
//                   Logout
//                 </p>
//               </div>
//             </div>
//           </div>
//         ) : (
//           <button onClick={() => navigate('/login')} className="font-medium">
//             Create account
//           </button>
//         )}

//         {/* Mobile Menu Icon */}
//         <img
//           onClick={() => setShowMenu(true)}
//           className="w-6 md:hidden cursor-pointer"
//           src={assets.menu_icon}
//           alt=""
//         />

//         {/* Mobile Menu */}
//         <div
//           className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden top-0 right-0 bottom-0 z-20 bg-white overflow-hidden transition-all`}
//         >
//           <div className="flex items-center justify-between px-5 py-6">
//             <img className="w-36" src={assets.logo} alt="" />
//             <img
//               onClick={() => setShowMenu(false)}
//               className="w-7 cursor-pointer"
//               src={assets.cross_icon}
//               alt=""
//             />
//           </div>

//           <ul className="flex flex-col items-center gap-4 mt-5 text-lg font-medium">
//             <NavLink onClick={() => setShowMenu(false)} to="/">Home</NavLink>
//             <NavLink onClick={() => setShowMenu(false)} to="/doctors">All Doctors</NavLink>
//             <NavLink onClick={() => setShowMenu(false)} to="/about">About</NavLink>
//             <NavLink onClick={() => setShowMenu(false)} to="/contact">Contact</NavLink>
//           </ul>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default Navbar


import React, { useState, useContext } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { AppContext } from "../context/AppContext.jsx";

const Navbar = () => {
  const navigate = useNavigate();
  const { token, setToken, userData } = useContext(AppContext);

  const [showMenu, setShowMenu] = useState(false);

  // ✅ LOGOUT FUNCTION (FIXED)
  const logout = () => {
    setToken(null);
    localStorage.removeItem("token");
    navigate("/login");
  };

  // ✅ NAV ITEM COMPONENT
  const navItem = (to, label) => (
    <NavLink
      to={to}
      className="group py-1 block text-center font-medium"
    >
      {({ isActive }) => (
        <>
          {label}
          <hr
            className={`border-none h-0.5 bg-primary w-3/5 m-auto 
            ${isActive ? "block" : "hidden group-hover:block"}`}
          />
        </>
      )}
    </NavLink>
  );

  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-[#f3f4f6]">

      {/* LOGO */}
      <img
        onClick={() => navigate("/")}
        className="w-44 cursor-pointer"
        src={assets.logo}
        alt="logo"
      />

      {/* DESKTOP MENU */}
      <ul className="hidden md:flex items-start gap-5">
        <li>{navItem("/", "Home")}</li>
        <li>{navItem("/doctors", "All Doctors")}</li>
        <li>{navItem("/about", "About")}</li>
        <li>{navItem("/contact", "Contact")}</li>
      </ul>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* USER DROPDOWN */}
        {token && userData ? (
          <div className="flex items-center gap-2 cursor-pointer group relative">
            <img
              className="w-8 rounded-full"
              src={userData?.image || assets.profile_pic}
              alt="profile"
            />
            <img className="w-2.5" src={assets.dropdown_icon} alt="dropdown" />

            <div className="absolute right-0 top-0 pt-14 hidden group-hover:block z-20">
              <div className="min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4 text-gray-600">
                <p
                  onClick={() => navigate("/my-profile")}
                  className="hover:text-black cursor-pointer"
                >
                  My Profile
                </p>
                <p
                  onClick={() => navigate("/my-appointments")}
                  className="hover:text-black cursor-pointer"
                >
                  My Appointments
                </p>
                <p
                  onClick={logout}
                  className="hover:text-black cursor-pointer"
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="font-medium"
          >
            Create account
          </button>
        )}

        {/* MOBILE MENU ICON */}
        <img
          onClick={() => setShowMenu(prev => !prev)}
          className="w-6 md:hidden cursor-pointer"
          src={assets.menu_icon}
          alt="menu"
        />

        {/* MOBILE MENU */}
        <div
          className={`${
            showMenu ? "fixed w-full" : "h-0 w-0"
          } md:hidden top-0 right-0 bottom-0 z-20 bg-white overflow-hidden transition-all`}
        >
          <div className="flex items-center justify-between px-5 py-6">
            <img className="w-36" src={assets.logo} alt="logo" />
            <img
              onClick={() => setShowMenu(false)}
              className="w-7 cursor-pointer"
              src={assets.cross_icon}
              alt="close"
            />
          </div>

          <ul className="flex flex-col items-center gap-4 mt-5 text-lg font-medium">
            <NavLink onClick={() => setShowMenu(false)} to="/">Home</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/doctors">All Doctors</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/about">About</NavLink>
            <NavLink onClick={() => setShowMenu(false)} to="/contact">Contact</NavLink>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default Navbar;
