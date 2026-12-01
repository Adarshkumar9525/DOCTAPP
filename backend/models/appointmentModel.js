// ==========================================
// Appointment Data Schema Model (appointmentModel.js)
// ==========================================

import mongoose from "mongoose";

/**
 * Mongoose Schema definition for Patient-Doctor Appointments.
 * Stores appointment slot date/time, snapshots of patient and doctor details, and payment/completion status.
 */
const appointmentSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },         // Patient MongoDB User ID
    docId: { type: String, required: true },          // Doctor MongoDB Doctor ID
    slotDate: { type: String, required: true },       // Appointment date string (e.g., "2026-10-15")
    slotTime: { type: String, required: true },       // Appointment time slot string (e.g., "10:00 AM")
    userData: { type: Object, required: true },       // Denormalized snapshot of patient profile at booking time
    docData: { type: Object, required: true },        // Denormalized snapshot of doctor profile at booking time
    amount: { type: Number, required: true },         // Consultation fee amount charged
    date: { type: String, required: true },           // Booking creation timestamp
    cancelled: { type: Boolean, default: false },     // Flag indicating if appointment was cancelled
    payment: { type: Boolean, default: false },       // Standard boolean flag for Razorpay payment status
    Payment: { type: Boolean, default: false },       // Legacy duplicate boolean flag maintained for compatibility
    isCompleted: { type: Boolean, default: false },   // Flag indicating if doctor marked consultation as completed
  }
);

// Reuse existing model instance if registered
const appointmentModel = 
  mongoose.models.appointment || mongoose.model("appointments", appointmentSchema);

export default appointmentModel;