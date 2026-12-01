// ==========================================
// Doctor Controller Logic (doctorcontroller.js)
// Handles doctor authentication, appointment status management, dashboard statistics, & profile updates.
// ==========================================

import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* =====================================================
   DOCTOR LOGIN
   POST /api/doctor/login
===================================================== */
const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find doctor record by email
    const doctor = await doctorModel.findOne({ email });
    if (!doctor)
      return res.json({ success: false, message: "Invalid credentials" });

    // Compare bcrypt password hash
    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch)
      return res.json({ success: false, message: "Invalid credentials" });

    // Sign JWT token valid for 7 days
    const token = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ success: true, token });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   GET ALL DOCTORS (PATIENT PUBLIC SIDE)
   GET /api/doctor/list
===================================================== */
const doctorList = async (req, res) => {
  try {
    // Fetch all doctors hiding password and email fields
    const doctors = await doctorModel.find({}).select("-password -email");
    res.json({ success: true, doctors });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   CHANGE DOCTOR AVAILABILITY
   POST /api/doctor/change-availability
===================================================== */
const changeAvailability = async (req, res) => {
  try {
    const doctor = await doctorModel.findById(req.docId);
    // Toggle boolean availability state
    doctor.available = !doctor.available;
    await doctor.save();

    res.json({
      success: true,
      message: "Availability updated",
      available: doctor.available,
    });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   GET DOCTOR APPOINTMENTS
   GET /api/doctor/appointments
===================================================== */
const appointmentsDoctor = async (req, res) => {
  try {
    // Fetch appointments corresponding to logged-in doctor
    const appointments = await appointmentModel.find({ docId: req.docId });
    res.json({ success: true, appointments });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   MARK APPOINTMENT COMPLETED
   POST /api/doctor/complete-appointment
===================================================== */
const appointmentcomplete = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointment = await appointmentModel.findById(appointmentId);

    if (!appointment)
      return res.json({ success: false, message: "Appointment not found" });

    // Authorization security check — doctor can only complete their own appointments
    if (appointment.docId.toString() !== req.docId)
      return res.json({ success: false, message: "Not Authorized" });

    appointment.isCompleted = true;
    appointment.status = "completed";
    await appointment.save();

    res.json({ success: true, message: "Appointment Completed" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   CANCEL APPOINTMENT (DOCTOR SIDE)
   POST /api/doctor/cancel-appointment
===================================================== */
const appointmentcancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointment = await appointmentModel.findById(appointmentId);

    if (!appointment)
      return res.json({ success: false, message: "Appointment not found" });

    // Authorization security check
    if (appointment.docId.toString() !== req.docId)
      return res.json({ success: false, message: "Not Authorized" });

    appointment.cancelled = true;
    appointment.status = "cancelled";
    await appointment.save();

    res.json({ success: true, message: "Appointment Cancelled" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   DOCTOR DASHBOARD METRICS
   GET /api/doctor/dashboard
===================================================== */
const doctorDashboard = async (req, res) => {
  try {
    const appointments = (await appointmentModel.find({ docId: req.docId })) || [];

    let earnings = 0;
    let patients = [];

    // Aggregate doctor metrics
    appointments.forEach((item) => {
      // Calculate earnings from completed or paid appointments
      if (item.isCompleted || item.payment || item.Payment || item.status === "completed") {
        earnings += item.amount || 0;
      }
      // Unique patient count
      if (item.userId && !patients.includes(item.userId.toString())) {
        patients.push(item.userId.toString());
      }
    });

    const dashData = {
      earnings,
      patients: patients.length,
      appointments: appointments.length,
      latestAppointments: [...appointments].reverse().slice(0, 5), // Latest 5 appointments
    };

    res.json({ success: true, dashData });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   GET DOCTOR PROFILE
   GET /api/doctor/profile
===================================================== */
const doctorProfile = async (req, res) => {
  try {
    const profileData = await doctorModel
      .findById(req.docId)
      .select("-password"); // Exclude password

    res.json({ success: true, profileData });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   UPDATE DOCTOR PROFILE
   POST /api/doctor/update-profile
===================================================== */
const updateDoctorProfile = async (req, res) => {
  try {
    const { fees, address, available } = req.body;

    await doctorModel.findByIdAndUpdate(req.docId, {
      fees,
      address,
      available,
    });

    res.json({ success: true, message: "Profile Updated" });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

export {
  loginDoctor,
  doctorList,
  changeAvailability,
  appointmentsDoctor,
  appointmentcomplete,
  appointmentcancel,
  doctorDashboard,
  doctorProfile,
  updateDoctorProfile,
};
