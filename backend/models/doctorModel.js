

import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: { type: String, required: true, unique: true },

    password: { type: String, required: true },

    image: { type: String, default: "" },

    phone: { type: String, default: "" }, // optional, can fill later

    speciality: { type: String, required: true },

    experience: { type: String, required: true },

    fees: { type: Number, required: true },

    address: {
      line1: { type: String, required: true },
      line2: { type: String, required: true }
    },

    available: { type: Boolean, default: true },

    date: { type: Date, default: Date.now },

    degree: { type: String, required: true },

    about: { type: String, required: true },

    slots_booked: {
      type: Object,
      default: {}
    }
  },
  { minimize: false }
);

const doctorModel =
  mongoose.models.doctors || mongoose.model("doctors", doctorSchema);

export default doctorModel;
