


import { createContext, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const backendUrl = import.meta.env.VITE_BACKEND_URL;
export const AdminContext = createContext();

const AdminContextProvider = ({ children }) => {

  // Read 'aToken' from localStorage (matches Login.jsx, Navbar.jsx, and DoctorContext.jsx)
  const [token, setToken] = useState(
    localStorage.getItem("aToken") || ""
  );

  const [doctors, setDoctors] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(false);

  // ✅ Get All Doctors
  const getAllDoctors = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/all-doctors",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        setDoctors(data.doctors);
        console.log("Doctors:", data.doctors);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Change Availability
  const changeAvailability = async (docId) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/admin/change-availability",
        { docId },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (data.success) {
        toast.success(data.message);
        getAllDoctors();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const getAllAppointments = async () => {
  try {
    console.log("TOKEN FROM CONTEXT:", token);

    const { data } = await axios.get(
      backendUrl + "/api/admin/appointments",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (data.success) {
      setAppointments(data.appointments);
      console.log("Appointments:", data.appointments);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error(error.response?.data?.message || error.message);
  }
};

const cancelAppointment = async (appointmentId) => {
  try {
    const { data } = await axios.post(
      backendUrl + '/api/admin/cancel-appointment',
      { appointmentId },   // ⭐ correct key
      {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      }
    );

    if (data.success) {
      toast.success(data.message);
      getAllAppointments(); // refresh list
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    toast.error( error.message);
  }
}

const getDashData = async () => {
  try {
    const { data } = await axios.get(
      backendUrl + "/api/admin/dashboard",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (data.success) {
      setDashData(data.dashData);
      console.log("Dashboard Data:", data.dashData);
    } else {
      toast.error(data.message);
    }
  } catch (error) {
    toast.error( error.message);
  }
};



  // ✅ Context Value
  const value = {
    token,
    setToken,
    backendUrl,  
    doctors,
    getAllDoctors,
    changeAvailability, // 🔥 VERY IMPORTANT
    appointments,
    setAppointments,
    getAllAppointments
    ,cancelAppointment,
    dashData,
    getDashData
  };

  return (
    <AdminContext.Provider value={value}>
      {children}
    </AdminContext.Provider>
  );
};

export default AdminContextProvider;
