// import validator from "validator";
// import bcrypt from "bcryptjs";
// import userModel from "../models/userModel.js";
// import jwt from "jsonwebtoken";
// import { v2 as cloudinary } from "cloudinary";
// import fs from "fs";
// import doctorModel from "../models/doctorModel.js";
// import appointmentModel from "../models/appointmentModel.js";
// import razorpay from "razorpay";

// /* =========================
//    REGISTER USER
// ========================= */
// const registerUser = async (req, res) => {
//   try {
//     const { name, email, password } = req.body;

//     if (!name || !email || !password)
//       return res.json({ success: false, message: "All fields required" });

//     if (!validator.isEmail(email))
//       return res.json({ success: false, message: "Enter valid email" });

//     if (password.length < 8)
//       return res.json({ success: false, message: "Password must be 8+ chars" });

//     const existingUser = await userModel.findOne({ email: email.toLowerCase() });
//     if (existingUser)
//       return res.json({ success: false, message: "User already exists" });

//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);

//     const user = await userModel.create({
//       name,
//       email: email.toLowerCase(),
//       password: hashedPassword,
//     });

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     res.json({ success: true, token });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    LOGIN USER
// ========================= */
// const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const user = await userModel.findOne({ email: email.toLowerCase() });
//     if (!user)
//       return res.json({ success: false, message: "Invalid credentials" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch)
//       return res.json({ success: false, message: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     res.json({ success: true, token });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    GET USER PROFILE
// ========================= */
// const getUserProfile = async (req, res) => {
//   try {
//     const user = await userModel.findById(req.userId).select("-password");
//     res.json({ success: true, userData: user });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    UPDATE USER PROFILE
// ========================= */
// const updateUserProfile = async (req, res) => {
//   try {
//     const { name, phone, address, dob, gender } = req.body;
//     const imageFile = req.file;

//     let parsedAddress = {};
//     if (address) parsedAddress = JSON.parse(address);

//     const updateData = { name, phone, address: parsedAddress, dob, gender };

//     if (imageFile) {
//       const upload = await cloudinary.uploader.upload(imageFile.path);
//       updateData.image = upload.secure_url;
//       fs.unlinkSync(imageFile.path);
//     }

//     await userModel.findByIdAndUpdate(req.userId, updateData);
//     res.json({ success: true, message: "Profile updated" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    BOOK APPOINTMENT
// ========================= */
// const bookAppointment = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { docId, slotDate, slotTime } = req.body;

//     const docData = await doctorModel.findById(docId);
//     if (!docData.available)
//       return res.json({ success: false, message: "Doctor not available" });

//     let slots_booked = docData.slots_booked;

//     if (slots_booked[slotDate]?.includes(slotTime))
//       return res.json({ success: false, message: "Slot not available" });

//     slots_booked[slotDate] = [...(slots_booked[slotDate] || []), slotTime];

//     const userData = await userModel.findById(userId).select("-password");

//     await appointmentModel.create({
//       userId,
//       docId,
//       slotDate,
//       slotTime,
//       userData,
//       docData,
//       amount: docData.fees,
//       Payment: false,
//       date: Date.now(),
//     });

//     await doctorModel.findByIdAndUpdate(docId, { slots_booked });

//     res.json({ success: true, message: "Appointment booked" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    LIST APPOINTMENTS
// ========================= */
// const listAppointments = async (req, res) => {
//   try {
//     const appointments = await appointmentModel
//       .find({ userId: req.userId })
//       .sort({ date: -1 });

//     res.json({ success: true, appointments });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// /* =========================
//    CANCEL APPOINTMENT (FIXED)
// ========================= */
// const cancelAppointment = async (req, res) => {
//   try {
//     const userId = req.userId;
//     const { appointmentId } = req.body;

//     const appointmentData = await appointmentModel.findById(appointmentId);
//     if (!appointmentData)
//       return res.json({ success: false, message: "Appointment not found" });

//     // 🔥 MAIN FIX
//     if (appointmentData.userId.toString() !== userId)
//       return res.json({ success: false, message: "Unauthorized action" });

//     await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

//     const { docId, slotDate, slotTime } = appointmentData;
//     const doctorData = await doctorModel.findById(docId);

//     let slots_booked = doctorData.slots_booked;
//     slots_booked[slotDate] = slots_booked[slotDate].filter(
//       (time) => time !== slotTime
//     );

//     await doctorModel.findByIdAndUpdate(docId, { slots_booked });

//     res.json({ success: true, message: "Appointment cancelled successfully" });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// };

// const razorpayInstance = new razorpay({
//   key_id: process.env.RAZORPAY_KEY_ID,
//   key_secret: process.env.RAZORPAY_KEY_SECRET,
// });
// //api to make a payment for appointment by rozarpay
//  const paymentRazorpay = async (req, res) => {
//   try { 
//    const {appointmentId} = req.body;
//   const appointmentData = await appointmentModel.findById(appointmentId);
//   if (!appointmentData||appointmentData.cancelled) {
//     return res.json({ success: false, message: "Appointment not found or cancelled" });
//   }


//   //creating options for razorpay payment
//  const options = {
//   amount: appointmentData.amount * 100, 
//   currency: process.env.CURRENCY,
//   receipt: appointmentId,
//  };


//  // creation of order
//  const order = await razorpayInstance.orders.create(options);
//  res.json({ success: true, order });
 
//  }catch (error) {
//     console.log(error)
//     res.json({ success: false, message: error.message });
//   }



//  }

//  // Api to verufy payment oof rozorpay

//  const verifyRazorpay = async(req,res) => {
//   try{
//     const {razorpay_order_id} = req.body
//     const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id)
//      if(orderInfo.status === "paid"){
//       await appointmentModel.findByIdAndUpdate(razorpay_order_id,{Payment:true})
//       res.json({success:true,message:"Payment verified successfully"})
//      }else{
//       res.json({success:false,message:"Payment failed"})
//      }
//   }
//   catch(error){
//  console.log(error)
//  res.json({success:false,message:"Payment failed"})
//   }
//  }
//  export {
//   registerUser,
//   loginUser,
//   getUserProfile,
//   updateUserProfile,
//   bookAppointment,
//   listAppointments,
//   cancelAppointment,
//   paymentRazorpay,
//   verifyRazorpay

// };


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

/* =========================
   RAZORPAY INSTANCE
========================= */
const razorpayInstance = new razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

/* =========================
   REGISTER USER
========================= */
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.json({ success: false, message: "All fields required" });

    if (!validator.isEmail(email))
      return res.json({ success: false, message: "Enter valid email" });

    if (password.length < 8)
      return res.json({ success: false, message: "Password must be 8+ chars" });

    const existingUser = await userModel.findOne({ email: email.toLowerCase() });
    if (existingUser)
      return res.json({ success: false, message: "User already exists" });

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await userModel.create({
      name,
      email: email.toLowerCase(),
      password: hashedPassword,
    });


                                                  console.log("JWT_SECRET:", process.env.JWT_SECRET);
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   LOGIN USER
========================= */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email: email.toLowerCase() });
    if (!user)
      return res.json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.json({ success: false, message: "Invalid credentials" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "7d",
    });

    res.json({ success: true, token });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   GET USER PROFILE
========================= */
const getUserProfile = async (req, res) => {
  try {
    const user = await userModel.findById(req.userId).select("-password");
    res.json({ success: true, userData: user });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   UPDATE USER PROFILE
========================= */
const updateUserProfile = async (req, res) => {
  try {
    const { name, phone, address, dob, gender } = req.body;
    const imageFile = req.file;

    let parsedAddress = {};
    if (address) parsedAddress = JSON.parse(address);

    const updateData = { name, phone, address: parsedAddress, dob, gender };

    if (imageFile) {
      const upload = await cloudinary.uploader.upload(imageFile.path);
      updateData.image = upload.secure_url;
      fs.unlinkSync(imageFile.path);
    }

    await userModel.findByIdAndUpdate(req.userId, updateData);
    res.json({ success: true, message: "Profile updated" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   BOOK APPOINTMENT
========================= */
const bookAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { docId, slotDate, slotTime } = req.body;

    const docData = await doctorModel.findById(docId);
    if (!docData.available)
      return res.json({ success: false, message: "Doctor not available" });

    let slots_booked = docData.slots_booked;

    if (slots_booked[slotDate]?.includes(slotTime))
      return res.json({ success: false, message: "Slot not available" });

    slots_booked[slotDate] = [...(slots_booked[slotDate] || []), slotTime];

    const userData = await userModel.findById(userId).select("-password");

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

    await doctorModel.findByIdAndUpdate(docId, { slots_booked });

    res.json({ success: true, message: "Appointment booked" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   LIST APPOINTMENTS
========================= */
const listAppointments = async (req, res) => {
  try {
    const appointments = await appointmentModel
      .find({ userId: req.userId })
      .sort({ date: -1 });

    res.json({ success: true, appointments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =========================
   CANCEL APPOINTMENT
========================= */
const cancelAppointment = async (req, res) => {
  try {
    const userId = req.userId;
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
    if (!appointmentData)
      return res.json({ success: false, message: "Appointment not found" });

    if (appointmentData.userId.toString() !== userId)
      return res.json({ success: false, message: "Unauthorized action" });

    await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true });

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

/* =========================
   CREATE RAZORPAY ORDER
========================= */
const paymentRazorpay = async (req, res) => {
  try {
    const { appointmentId } = req.body;

    const appointmentData = await appointmentModel.findById(appointmentId);
    if (!appointmentData || appointmentData.cancelled)
      return res.json({ success: false, message: "Appointment not found" });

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

/* =========================
   VERIFY RAZORPAY PAYMENT
========================= */
const verifyRazorpay = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature)
      return res.json({ success: false, message: "Invalid Signature" });

    const orderInfo = await razorpayInstance.orders.fetch(razorpay_order_id);
    const appointmentId = req.body.appointmentId || orderInfo.receipt;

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
