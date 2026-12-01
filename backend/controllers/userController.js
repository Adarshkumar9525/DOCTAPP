// ==========================================
// User Controller Logic (userController.js)
// Handles authentication, profile updates, appointment booking, cancellation, & Razorpay payment.
// ==========================================

import validator from "validator";
import bcrypt from "bcryptjs";
import userModel from "../models/userModel.js";
import jwt from "jsonwebtoken";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import razorpay from "razorpay";
import crypto from "crypto";

/* =========================================
   RAZORPAY INSTANCE INITIALIZATION
========================================= */
const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* =========================================
   REGISTER USER
   POST /api/user/register
========================================= */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Validate required fields
    if (!name || !email || !password)
      return res.json({ success: false, message: "All fields required" });

    // Validate email format
    if (!validator.isEmail(email))
      return res.json({ success: false, message: "Enter valid email" });

    // Validate password length
    if (password.length < 8)
      return res.json({ success: false, message: "Password must be 8+ chars" });

    // Check if user already exists
    const existingUser = await userModel.findOne({ email: email.toLowerCase() });
    if (existingUser)
      return res.json({ success: false, message: "User already exists" });

    // Hash user password using bcrypt
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user document in MongoDB
    const user = await userModel.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });

    // Generate JWT token valid for 7 days
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   LOGIN USER
   POST /api/user/login
========================================= */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await userModel.findOne({ email: email.toLowerCase() });
    if (!user)
      return res.json({ success: false, message: "Invalid credentials" });

    // Compare provided password with stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.json({ success: false, message: "Invalid credentials" });

    // Sign JWT token
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   GET USER PROFILE
   GET /api/user/get-profile
========================================= */
const getUserProfile = async (req, res) => {
  try {
    // Fetch profile data excluding hashed password
    const user = await userModel.findById(req.userId).select("-password");
    res.json({ success: true, userData: user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   UPDATE USER PROFILE
   POST /api/user/update-profile
========================================= */
const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;

    // Safely parse JSON address string
    let parsedAddress = {};
    if (address) parsedAddress = JSON.parse(address);

    const updateData = { name, phone, address: parsedAddress, dob, gender };

    // Upload new profile image to Cloudinary if provided
    if (imageFile) {
      const upload = await cloudinary.uploader.upload(imageFile.path);
      updateData.image = upload.secure_url;
      fs.unlinkSync(imageFile.path); // Remove local file after cloud upload
    }

    await userModel.findByIdAndUpdate(req.userId, updateData);
    res.json({ success: true, message: "Profile updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   BOOK APPOINTMENT
   POST /api/user/book-appointment
========================================= */
const bookAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { docId, slotDate, slotTime } = req.body;

    // Check doctor availability
    const docData = await doctorModel.findById(docId);
    if (!docData.available)
      return res.json({ success: false, message: "Doctor not available" });

    let slots_booked = docData.slots_booked;

    // Check if slot is already reserved
    if (slots_booked[slotDate]?.includes(slotTime))
      return res.json({ success: false, message: "Slot not available" });

    // Mark slot as booked
    slots_booked[slotDate] = [...(slots_booked[slotDate] || []), slotTime];

    const userData = await userModel.findById(userId).select("-password");

    // Create appointment document
    await appointmentModel.create({
      userId,
      docId,
      slotDate,
      slotTime,
      userData,
      docData,
      amount: docData.fees,
      payment: false,
      Payment: false,
      date: Date.now(),
    });

    // Update doctor's booked slots object in database
    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment booked" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   LIST APPOINTMENTS
   GET /api/user/appointments
========================================= */
const listAppointments = async (req, res) => {
  try {
    // Fetch all user appointments sorted by booking date descending
    const appointments = await appointmentModel
      .find({ userId: req.userId })
      .sort({ date: -1 });

    res.json({ success: true, appointments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   CANCEL APPOINTMENT
   POST /api/user/cancel-appointment
========================================= */
const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
    if (!appointmentData)
      return res.json({ success: false, message: "Appointment not found" });

    // Ownership check — user can only cancel their own appointment
    if (appointmentData.userId.toString() !== userId)
      return res.json({ success: false, message: "Unauthorized action" });

    // Mark appointment as cancelled
    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

    // Release doctor's booked slot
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
   CREATE RAZORPAY ORDER
   POST /api/user/payment-razorpay
========================================= */
const paymentRazorpay = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
    if (!appointmentData || appointmentData.cancelled)
      return res.json({ success: false, message: "Appointment not found" });

    // Razorpay amount expects value in paisa (1 INR = 100 paise)
    const options = {
      amount: appointmentData.amount * 100,
      currency: "INR",
      receipt: appointmentId.toString(),
    };

    const order = await razorpayInstance.orders.create(options);
    res.json({ success: true, order });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

/* =========================================
   VERIFY RAZORPAY PAYMENT SIGNATURE
   POST /api/user/verifyRazorpay
========================================= */
const verifyRazorpay = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    // Reconstruct payload body string
    const body = razorpay_order_id + "|" + razorpay_payment_id;

    // Generate expected HMAC-SHA256 signature using secret key
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    // Cryptographic verification check
    if (expectedSignature !== razorpay_signature)
      return res.json({ success: false, message: "Invalid Signature" });

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);
    const appointmentId = req.body.appointmentId || orderInfo.receipt;

    // Mark appointment payment status as true
    await appointmentModel.findByIdAndUpdate(appointmentId, {
      payment: true,
      Payment: true
    });

    res.json({ success: true, message: "Payment Successful 🎉" });

  } catch (error) {
    console.log(error);
    res.json({ success: false, message: error.message });
  }
};

export {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile,
  bookAppointment,
  listAppointments,
  cancelAppointment,
  paymentRazorpay,
  verifyRazorpay,
};
