
import { createContext, useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

// ⭐ MUST EXPORT (named)
export const AppContext = createContext();

const AppContextProvider = ({ children }) => {

  // ⭐ IMPORTANT — small "l"
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  /* ================= AUTH ================= */
  const [token, setToken] = useState(
    localStorage.getItem("token") || null
  );

  /* ================= USER ================= */
  const [userData, setUserData] = useState(null);

  /* ================= DOCTORS ================= */
  const [doctors, setDoctors] = useState([]);

  /* ================= GET DOCTORS ================= */
  const getDoctorsData = async () => {
    try {
      const { data } = await axios.get(
        `${backendUrl}/api/doctor/list`
      );

      if (data.success) {
        setDoctors(data.doctors);
      } else {
        toast.error(data.message);
      }

    } catch (error) {
      toast.error("Failed to fetch doctors");
    }
  };

  /* ================= LOAD USER PROFILE ================= */
  const loadUserProfileData = async () => {
    if (!token) return;

    try {
      const { data } = await axios.get(
        `${backendUrl}/api/user/get-profile`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (data.success) {
        setUserData(data.userData);
      } else {
        logoutUser();
      }

    } catch (error) {
      logoutUser();
    }
  };

  /* ================= LOGOUT ================= */
  const logoutUser = () => {
    setToken(null);
    localStorage.removeItem("token");
    setUserData(null);
  };

  /* ================= EFFECTS ================= */
  useEffect(() => {
    getDoctorsData();
  }, []);

  useEffect(() => {
    if (token) loadUserProfileData();
  }, [token]);

  /* ================= CONTEXT VALUE ================= */
  const value = {
    backendUrl,          // ⭐ FIXED NAME
    doctors,
    getDoctorsData,
    token,
    setToken,
    logoutUser,
    userData,
    setUserData,
    loadUserProfileData,
    currencySymbol: "₹",
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
