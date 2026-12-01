// ==========================================
// Admin Route Definitions (adminRouter.js)
// ==========================================

import express from "express";
import {
  addDoctor,
  loginAdmin,
  allDoctors,
  appointmentsAdmin,
  appointmentCancel,
  adminDashboard
} from "../controllers/admincontroller.js";

import upload from "../middlewares/multer.js";
import authAdmin from "../middlewares/autthAdmin.js";
import { changeAvailability } from "../controllers/doctorcontroller.js";

const adminRouter = express.Router();

// ------------------------------------------
// PUBLIC ADMIN ROUTE
// ------------------------------------------

// Admin credentials login
adminRouter.post("/login-admin", loginAdmin);

// ------------------------------------------
// PROTECTED ADMIN ROUTES (authAdmin)
// ------------------------------------------

// Add a new doctor profile with uploaded photo
adminRouter.post(
  "/add-doctor",
  authAdmin,               // Verify admin role
  upload.single("image"),  // Process image file upload
  addDoctor
);

// Fetch all registered doctors list for admin management
adminRouter.post("/all-doctors", authAdmin, allDoctors);

// Toggle doctor availability status
adminRouter.post("/change-availability", authAdmin, changeAvailability);

// Fetch all system-wide patient appointments
adminRouter.get("/appointments", authAdmin, appointmentsAdmin);

// Admin cancellation of an appointment
adminRouter.post("/cancel-appointment", authAdmin, appointmentCancel);

// Fetch system analytics data for admin dashboard
adminRouter.get("/dashboard", authAdmin, adminDashboard);

export default adminRouter;
