// ==========================================
// Admin Controller Logic (admincontroller.js)
// Handles admin login, doctor registration, system-wide appointment management, & admin dashboard metrics.
// ==========================================

import validator from "validator";
import bcrypt from "bcryptjs";
import { v2 as cloudinary } from "cloudinary";
import doctorModel from "../models/doctorModel.js";
import jwt from "jsonwebtoken";
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/userModel.js";

/* =========================================
   ADD DOCTOR
   POST /api/admin/add-doctor
========================================= */
const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      speciality,
      experience,
      fees,
      degree,
      about
    } = req.body;

    // Parse address structure safely from JSON or form payload
    let addressObj = {};
    if (typeof req.body.address === "string") {
      try {
        addressObj = JSON.parse(req.body.address);
      } catch (e) {
        addressObj = {};
      }
    } else if (typeof req.body.address === "object" && req.body.address !== null) {
      addressObj = req.body.address;
    }

    const address = {
      line1: addressObj.line1 || req.body["address.line1"] || req.body.address1 || "",
      line2: addressObj.line2 || req.body["address.line2"] || req.body.address2 || ""
    };

    // Required fields validation
    if (
      !name ||
      !email ||
      !password ||
      !speciality ||
      !experience ||
      !fees ||
      !degree ||
      !about ||
      !address.line1
    ) {
      return res.status(400).json({
        success: false,
        message: "All required fields must be filled (including Address Line 1)"
      });
    }

    // Email format validation
    if (!validator.isEmail(email)) {
      return res.status(400).json({
        success: false,
        message: "Invalid email format"
      });
    }

    // Check for existing doctor with same email
    const existingDoctor = await doctorModel.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({
        success: false,
        message: "Doctor already exists with this email"
      });
    }

    // Require doctor image file upload
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Doctor image is required"
      });
    }

    // Encrypt doctor password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);

    // Upload doctor photo to Cloudinary cloud storage
    const imageUpload = await cloudinary.uploader.upload(req.file.path, {
      resource_type: "image"
    });

    // Create doctor record in MongoDB
    const newDoctor = await doctorModel.create({
      name,
      email,
      password: hashedPassword,
      speciality,
      experience,
      fees: Number(fees),
      degree,
      about,
      address,
      image: imageUpload.secure_url,
      date: Date.now()
    });

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctor: newDoctor
    });

  } catch (error) {
    console.error("ADD DOCTOR ERROR:", error);
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* =========================================
   ADMIN LOGIN
   POST /api/admin/login-admin
========================================= */
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate credentials against environment variables
    if (
      email === process.env.ADMIN_EMAIL &&
      password === process.env.ADMIN_PASSWORD
    ) {
      // Generate Admin JWT token carrying explicit role claim
      const token = jwt.sign(
        {
          id: "admin123",
          email,
          role: "admin" // Critical role claim for authAdmin middleware
        },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
      );

      return res.json({
        success: true,
        message: "Admin logged in successfully",
        token
      });
    }

    res.status(401).json({
      success: false,
      message: "Invalid credentials"
    });

  } catch (error) {
    console.error("ADMIN LOGIN ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Error logging in admin"
    });
  }
};

/* =========================================
   GET ALL DOCTORS (ADMIN SIDE)
   POST /api/admin/all-doctors
========================================= */
const allDoctors = async (req, res) => {
  try {
    const doctors = await doctorModel
      .find({})
      .select("-password");

    res.json({
      success: true,
      doctors
    });
  } catch (error) {
    console.error("FETCH DOCTORS ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Error fetching doctors"
    });
  }
};

/* =========================================
   GET ALL APPOINTMENTS (ADMIN SIDE)
   GET /api/admin/appointments
========================================= */
const appointmentsAdmin = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({});
    res.json({ success: true, appointments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   CANCEL APPOINTMENT (ADMIN SIDE)
   POST /api/admin/cancel-appointment
========================================= */
const appointmentCancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
   
    // Mark appointment as cancelled
    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

    // Release doctor's slot in slots_booked object
    const { docId, slotDate, slotTime } = appointmentData;
    const doctorData = await doctorModel.findById(docId);

    let slots_booked = doctorData.slots_booked;
    slots_booked[slotDate] = slots_booked[slotDate].filter(
      (time) => time !== slotTime
    );

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment cancelled successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   GET ADMIN DASHBOARD METRICS
   GET /api/admin/dashboard
========================================= */
const adminDashboard = async (req, res) => {
  try {
    const doctors = await doctorModel.find({});
    const users = await userModel.find({});
    const appointments = await appointmentModel.find({}).sort({ date: -1, _id: -1 });

    let earnings = 0;
    // Calculate total platform revenue from completed/paid bookings
    appointments.forEach((item) => {
      if (item.payment || item.Payment || item.isCompleted) {
        earnings += item.amount || 0;
      }
    });

    const dashData = {
      doctors: doctors.length,
      appointments: appointments.length,
      patients: users.length,
      earnings,
      latestAppointments: appointments.slice(0, 5) // Recent 5 appointments
    };

    res.json({ success: true, dashData });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export { addDoctor, loginAdmin, allDoctors, appointmentsAdmin, appointmentCancel, adminDashboard };
