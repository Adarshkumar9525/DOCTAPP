

import React, { useState, useContext } from 'react';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useNavigate } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate();

  const [state, setState] = useState('Admin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const { setToken, backendUrl } = useContext(AdminContext);
  const { setDToken } = useContext(DoctorContext);

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {

      // ================= ADMIN LOGIN =================
      if (state === 'Admin') {

        const { data } = await axios.post(
          `${backendUrl}/api/admin/login-admin`,
          { email, password }
        );

        if (data.success) {

          // ⭐ remove doctor login
           localStorage.removeItem("dToken");

          // ⭐ save correct admin token key
          localStorage.setItem("aToken", data.token);
          setToken(data.token);

          toast.success("Admin Login Successful");
          navigate("/");
        } 
        else {
          toast.error(data.message);
        }
      }

      // ================= DOCTOR LOGIN =================
      else {

        const { data } = await axios.post(
          `${backendUrl}/api/doctor/login`,
          { email, password }
        );

        if (data.success) {

          // ⭐ remove admin login
          localStorage.removeItem("aToken");

          localStorage.setItem("dToken", data.token);
          setDToken(data.token);

          toast.success("Doctor Login Successful");
          navigate("/");
        } 
        else {
          toast.error(data.message);
        }
      }

    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="min-h-[80vh] flex items-center">
      <div className="flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-[#5E5E5E] text-sm shadow-lg">

        <p className="text-2xl font-semibold m-auto">
          <span className="text-[#5F6FFF]">{state}</span> Login
        </p>

        <div className="w-full">
          <p>Email</p>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            type="email"
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border border-[#DADADA] rounded w-full p-2 mt-1"
            type="password"
            required
          />
        </div>

        <button className="bg-[#5F6FFF] text-white w-full py-2 rounded-md text-base">
          Login
        </button>

        {
          state === 'Admin'
            ? <p>Doctor Login? <span className="text-[#5F6FFF] underline cursor-pointer" onClick={() => setState('Doctor')}>Click here</span></p>
            : <p>Admin Login? <span className="text-[#5F6FFF] underline cursor-pointer" onClick={() => setState('Admin')}>Click here</span></p>
        }

      </div>
    </form>
  );
};

export default Login;

