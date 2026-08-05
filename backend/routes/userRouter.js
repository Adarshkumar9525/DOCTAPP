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

console.log("✅ userRouter loaded");

import authUser from "../middlewares/authUser.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

/* =========================
   AUTH ROUTES
========================= */

// Register user
userRouter.post("/register", registerUser);

// Login user
userRouter.post("/login", loginUser);

/* =========================
   PROFILE ROUTES
========================= */

// Get user profile
userRouter.get(
  "/get-profile",
  authUser,
  getUserProfile
);

// Update user profile (with optional image)
userRouter.post(
  "/update-profile",
  authUser,
  upload.single("image"), // image field name must be "image"
  updateUserProfile
);

/* =========================
   APPOINTMENT ROUTES
========================= */

// Book appointment
userRouter.post(
  "/book-appointment",
  authUser,
  bookAppointment
);

// List user appointments
userRouter.get(
  "/appointments",
  authUser,
  listAppointments
);

// Cancel appointment
userRouter.post(
  "/cancel-appointment",
  authUser,
  cancelAppointment
);

// Razorpay payment route
userRouter.post(
  "/payment-razorpay",
  authUser,
  paymentRazorpay
);

userRouter.post('/verifyRazorpay', authUser, verifyRazorpay);

/* =========================
   AI SYMPTOM CHECKER ROUTES (Dual Support)
========================= */
userRouter.post("/symptom-check", authUser, checkSymptoms);
userRouter.get("/ai-history", authUser, getSymptomHistory);

export default userRouter;
