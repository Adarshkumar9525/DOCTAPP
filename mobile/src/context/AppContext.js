import React, { createContext, useEffect, useState } from "react";
import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Alert } from "react-native";
import { API_BASE_URL } from "../config";

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const backendUrl = API_BASE_URL;

  const [token, setToken] = useState(null);
  const [userData, setUserData] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load token on startup
  useEffect(() => {
    const loadStoredToken = async () => {
      try {
        const storedToken = await AsyncStorage.getItem("userToken");
        if (storedToken) {
          setToken(storedToken);
        }
      } catch (e) {
        console.error("Failed to load token", e);
      }
    };
    loadStoredToken();
  }, []);

  // Fetch all doctors from API
  const getDoctorsData = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/doctor/list`);
      if (data.success) {
        setDoctors(data.doctors);
      } else {
        Alert.alert("Error", data.message || "Failed to load doctors");
      }
    } catch (error) {
      console.log("Error loading doctors:", error.message);
    } finally {
      setLoading(false);
    }
  };

  // Fetch user profile
  const loadUserProfileData = async (userToken = token) => {
    if (!userToken) return;

    try {
      const { data } = await axios.get(`${backendUrl}/api/user/get-profile`, {
        headers: { Authorization: `Bearer ${userToken}` },
      });

      if (data.success) {
        setUserData(data.userData);
      } else {
        logoutUser();
      }
    } catch (error) {
      console.log("Error loading user profile:", error.message);
      logoutUser();
    }
  };

  // Save token and update state
  const saveToken = async (newToken) => {
    try {
      if (newToken) {
        await AsyncStorage.setItem("userToken", newToken);
        setToken(newToken);
        await loadUserProfileData(newToken);
      } else {
        await logoutUser();
      }
    } catch (e) {
      console.error(e);
    }
  };

  // Logout
  const logoutUser = async () => {
    try {
      await AsyncStorage.removeItem("userToken");
      setToken(null);
      setUserData(null);
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    getDoctorsData();
  }, []);

  useEffect(() => {
    if (token) {
      loadUserProfileData(token);
    }
  }, [token]);

  const value = {
    backendUrl,
    doctors,
    getDoctorsData,
    token,
    saveToken,
    logoutUser,
    userData,
    setUserData,
    loadUserProfileData,
    currencySymbol: "₹",
    loading,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
