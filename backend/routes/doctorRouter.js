// ==========================================
// Doctor Route Definitions (doctorRouter.js)
// ==========================================

import express from "express";
import { 
  doctorList,
  loginDoctor, 
  appointmentsDoctor,
  appointmentcancel,
  appointmentcomplete,
  doctorDashboard,
  doctorProfile,
  updateDoctorProfile 
} from "../controllers/doctorcontroller.js";

import authDoctor from "../middlewares/authDoctor.js";

const doctorRouter = express.Router();

// ------------------------------------------
// PUBLIC ROUTES
// ------------------------------------------

// Fetch public list of all doctors for patient discovery
doctorRouter.get("/list", doctorList);

// Doctor login authentication endpoint
doctorRouter.post("/login", loginDoctor);

// ------------------------------------------
// PROTECTED DOCTOR ROUTES (authDoctor)
// ------------------------------------------

// Fetch appointments booked for logged-in doctor
doctorRouter.get("/appointments", authDoctor, appointmentsDoctor);

// Cancel specific patient appointment from doctor side
doctorRouter.post("/cancel-appointment", authDoctor, appointmentcancel);

// Mark appointment status as completed
doctorRouter.post("/complete-appointment", authDoctor, appointmentcomplete);

// Fetch metrics & recent activity for doctor dashboard
doctorRouter.get("/dashboard", authDoctor, doctorDashboard);

// Fetch doctor's own profile information
doctorRouter.get("/profile", authDoctor, doctorProfile);

// Update doctor fees, clinic address, or availability
doctorRouter.post("/update-profile", authDoctor, updateDoctorProfile);

export default doctorRouter;
