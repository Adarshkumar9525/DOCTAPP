// ==========================================
// Doctor Data Schema Model (doctorModel.js)
// ==========================================

import mongoose from "mongoose";

/**
 * Mongoose Schema definition for Doctors.
 * Defines credentials, professional details, consultation fees, availability, and booked slots.
 */
const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },                      // Doctor full name
    email: { type: String, required: true, unique: true },        // Unique doctor email address
    password: { type: String, required: true },                   // Encrypted password
    image: { type: String, default: "" },                         // Cloudinary image URL
    phone: { type: String, default: "" },                         // Phone number
    speciality: { type: String, required: true },                 // Medical specialization (e.g., Cardiologist)
    experience: { type: String, required: true },                 // Years of clinical experience
    fees: { type: Number, required: true },                       // Consultation fee amount in INR
    address: {
      line1: { type: String, required: true },                  // Clinic Address Line 1
      line2: { type: String, default: "" }                       // Clinic Address Line 2
    },
    available: { type: Boolean, default: true },                  // Is doctor currently accepting appointments
    date: { type: Date, default: Date.now },                      // Account creation timestamp
    degree: { type: String, required: true },                     // Educational degree qualification (e.g., MBBS, MD)
    about: { type: String, required: true },                      // Professional biography/summary
    slots_booked: {
      type: Object,
      default: {}
    }                                                            // Object tracking booked slots per date: { "YYYY-MM-DD": ["10:00 AM"] }
  },
  { minimize: false }                                             // Prevent stripping empty slots_booked object
);

// Reuse existing model instance if already registered
const doctorModel =
  mongoose.models.doctors || mongoose.model("doctors", doctorSchema);

export default doctorModel;
