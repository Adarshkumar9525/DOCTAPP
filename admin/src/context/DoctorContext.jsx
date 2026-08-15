


import { createContext, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {

  // Backend URL
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  // Doctor Token
  const [dToken, setDToken] = useState(localStorage.getItem("dToken") || "");

  // States
  const [appointments, setAppointments] = useState([]);
  const [dashData, setDashData] = useState(false);
  const [profileData, setProfileData] = useState(false);

  // =========================
  // DOCTOR LOGIN
  // =========================
  const loginDoctor = async (email, password) => {
    try {
      const { data } = await axios.post(`${backendUrl}/api/doctor/login`, {
        email,
        password,
      });

      if (data.success) {
        localStorage.removeItem("aToken"); // remove admin login
        localStorage.setItem("dToken", data.token);
        setDToken(data.token);
        toast.success("Doctor Login Successful");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // LOGOUT
  // =========================
  const logoutDoctor = () => {
    localStorage.removeItem("dToken");
    localStorage.removeItem("aToken");
    setDToken("");
  };

  // =========================
  // GET APPOINTMENTS
  // =========================
  const getAppointments = async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/doctor/appointments`,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (data.success) {
        const reversedAppointments = [...data.appointments].reverse();
        setAppointments(reversedAppointments);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // COMPLETE APPOINTMENT
  // =========================
  // const completeAppointment = async (appointmentId) => {
  //   try {
  //     const { data } = await axios.post(
  //       backendUrl + "/api/doctor/complete-appointment",
  //       { appointmentId },
  //       { headers: { Authorization: `Bearer ${dToken}` } }
  //     );

  //     if (data.success) {
  //       toast.success(data.message);
  //       getAppointments();
  //     } else {
  //       toast.error(data.message);
  //     }

  //   } catch (error) {
  //     console.log(error);
  //     toast.error(error.message);
  //   }
  // };

  const completeAppointment = async (appointmentId) => {
  if (!dToken) {
    toast.error("Doctor not logged in");
    return;
  }

  try {
    console.log("Complete API called:", appointmentId); // debug

    const { data } = await axios.post(
      backendUrl + "/api/doctor/complete-appointment",
      { appointmentId },
      { headers: { Authorization: `Bearer ${dToken}` } }
    );

    if (data.success) {
      toast.success(data.message);
      getAppointments();
      getDashData();
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};


  // =========================
  // CANCEL APPOINTMENT
  // =========================
  // const cancelAppointment = async (appointmentId) => {
  //   try {
  //     const { data } = await axios.post(
  //       backendUrl + "/api/doctor/cancel-appointment",
  //       { appointmentId },
  //       { headers: { Authorization: `Bearer ${dToken}` } }
  //     );

  //     if (data.success) {
  //       toast.success(data.message);
  //       getAppointments();
  //     } else {
  //       toast.error(data.message);
  //     }

  //   } catch (error) {
  //     console.log(error);
  //     toast.error(error.message);
  //   }
  // };


  const cancelAppointment = async (appointmentId) => {
  if (!dToken) {
    toast.error("Doctor not logged in");
    return;
  }

  try {
    console.log("Cancel API called:", appointmentId); // debug

    const { data } = await axios.post(
      backendUrl + "/api/doctor/cancel-appointment",
      { appointmentId },
      { headers: { Authorization: `Bearer ${dToken}` } }
    );

    if (data.success) {
      toast.success(data.message);
      getAppointments();
      getDashData();
    } else {
      toast.error(data.message);
    }

  } catch (error) {
    console.log(error);
    toast.error(error.message);
  }
};

  // =========================
  // DASHBOARD DATA
  // =========================
  const getDashData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/doctor/dashboard",
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (data.success) {
        setDashData(data.dashData);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // GET PROFILE
  // =========================
  const getProfileData = async () => {
    try {
      const { data } = await axios.get(
        backendUrl + "/api/doctor/profile",
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (data.success) {
        setProfileData(data.profileData);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // UPDATE PROFILE
  // =========================
  const updateProfile = async (profileData) => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        profileData,
        { headers: { Authorization: `Bearer ${dToken}` } }
      );

      if (data.success) {
        toast.success(data.message);
        getProfileData();
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  // =========================
  // CONTEXT VALUE
  // =========================
  const value = {
    dToken,
    setDToken,
    backendUrl,
    appointments,
    getAppointments,
    loginDoctor,
    logoutDoctor,
    completeAppointment,
    cancelAppointment,
    dashData,
    getDashData,
    profileData,
    getProfileData,
    updateProfile,
  };

  return (
    <DoctorContext.Provider value={value}>
      {children}
    </DoctorContext.Provider>
  );
};

export default DoctorContextProvider;
