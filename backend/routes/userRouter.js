// ==========================================
// User / Patient Route Definitions (userRouter.js)
// ==========================================

import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  bookAppointment,
  listAppointments,
  cancelAppointment,
  paymentRazorpay,
  verifyRazorpay
} from "../controllers/userController.js";
import { checkSymptoms, getSymptomHistory } from "../controllers/aiController.js";

import authUser from "../middlewares/authUser.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

// ------------------------------------------
// AUTHENTICATION ROUTES (Public)
// ------------------------------------------

// Register new patient account
userRouter.post("/register", registerUser);

// Patient authentication login
userRouter.post("/login", loginUser);

// ------------------------------------------
// PROFILE ROUTES (Protected - authUser)
// ------------------------------------------

// Fetch logged-in user profile details
userRouter.get(
  "/get-profile",
  authUser,
  getUserProfile
);

// Update patient profile info with optional profile picture upload
userRouter.post(
  "/update-profile",
  authUser,
  upload.single("image"), // Multer processes 'image' file field
  updateUserProfile
);

// ------------------------------------------
// APPOINTMENT ROUTES (Protected - authUser)
// ------------------------------------------

// Book appointment with a doctor
userRouter.post(
  "/book-appointment",
  authUser,
  bookAppointment
);

// Get list of all appointments for logged-in patient
userRouter.get(
  "/appointments",
  authUser,
  listAppointments
);

// Cancel an existing appointment
userRouter.post(
  "/cancel-appointment",
  authUser,
  cancelAppointment
);

// Create Razorpay payment order
userRouter.post(
  "/payment-razorpay",
  authUser,
  paymentRazorpay
);

// Verify Razorpay payment HMAC signature
userRouter.post('/verifyRazorpay', authUser, verifyRazorpay);

// ------------------------------------------
// AI SYMPTOM CHECKER ROUTES (Protected - authUser)
// ------------------------------------------

// Process patient symptom evaluation using AI
userRouter.post("/symptom-check", authUser, checkSymptoms);

// Retrieve previous symptom assessment history
userRouter.get("/ai-history", authUser, getSymptomHistory);

export default userRouter;
