

// import doctorModel from "../models/doctorModel.js";
// import appointmentModel from "../models/appointmentModel.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";


// /* =====================================================
//    DOCTOR LOGIN
//    POST /api/doctor/login
// ===================================================== */
// const loginDoctor = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     const doctor = await doctorModel.findOne({ email });

//     if (!doctor) {
//       return res.json({ success: false, message: "Invalid credentials" });
//     }

//     const isMatch = await bcrypt.compare(password, doctor.password);

//     if (!isMatch) {
//       return res.json({ success: false, message: "Invalid credentials" });
//     }

//     const token = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET, {
//       expiresIn: "7d",
//     });

//     res.json({ success: true, token });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };



// /* =====================================================
//    GET ALL DOCTORS (PATIENT SIDE)
//    GET /api/doctor/list
// ===================================================== */
// const doctorList = async (req, res) => {
//   try {
//     const doctors = await doctorModel.find({}).select("-password -email");

//     res.json({
//       success: true,
//       doctors,
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };



// /* =====================================================
//    CHANGE AVAILABILITY (DOCTOR PANEL)
//    POST /api/doctor/change-availability
// ===================================================== */
// const changeAvailability = async (req, res) => {
//   try {
//     const docId = req.docId;

//     const doctor = await doctorModel.findById(docId);

//     if (!doctor) {
//       return res.json({ success: false, message: "Doctor not found" });
//     }

//     // toggle availability
//     doctor.available = !doctor.available;
//     await doctor.save();

//     res.json({
//       success: true,
//       message: "Availability status changed",
//       available: doctor.available,
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };



// /* =====================================================
//    GET DOCTOR APPOINTMENTS (DOCTOR PANEL)
//    GET /api/doctor/appointments
// ===================================================== */
// const appointmentsDoctor = async (req, res) => {
//   try {
//     const docId = req.docId;

//     const appointments = await appointmentModel.find({ docId });

//     res.json({
//       success: true,
//       appointments,
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };


// /* =====================================================
//    MARK APPOINTMENT COMPLETED (DOCTOR PANEL)
//    POST /api/doctor/complete-appointment
// ===================================================== */
// const appointmentcomplete = async (req, res) => {
//   try {
//     // ⭐ middleware se doctor id
//     const docId = req.docId;

//     // frontend se appointment id
//     const { appointmentId } = req.body;

//     const appointmentData = await appointmentModel.findById(appointmentId);

//     if (!appointmentData) {
//       return res.json({ success: false, message: "Appointment not found" });
//     }

//     // 🔐 security check → doctor sirf apni appointment complete kare
//     if (appointmentData.docId !== docId) {
//       return res.json({ success: false, message: "Not Authorized" });
//     }

//     // status update
//     await appointmentModel.findByIdAndUpdate(appointmentId, {
//       status: "completed",
//     });

//     res.json({
//       success: true,
//       message: "Appointment Completed",
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };
// /* =====================================================
//    CANCEL APPOINTMENT (DOCTOR PANEL)
//    POST /api/doctor/cancel-appointment
// ===================================================== */
// const appointmentcancel = async (req, res) => {
//   try {
//     const docId = req.docId;            // ⭐ middleware se
//     const { appointmentId } = req.body; // frontend se

//     const appointmentData = await appointmentModel.findById(appointmentId);

//     if (!appointmentData) {
//       return res.json({ success: false, message: "Appointment not found" });
//     }

//     // 🔐 doctor sirf apni appointment cancel kare
//     if (appointmentData.docId !== docId) {
//       return res.json({ success: false, message: "Not Authorized" });
//     }

//     await appointmentModel.findByIdAndUpdate(appointmentId, {
//       status: "cancelled",
//     });

//     res.json({
//       success: true,
//       message: "Appointment Cancelled",
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };

// //api to get dashboard data for doctor pannel

// const doctorDashboard = async (req, res) => {
//   try {
//     const docId = req.docId;
//     const appointments = await appointmentModel.findById(docId);

//     let earnings = 0;
//      appointments.forEach((appointment) => {
//        if (appointment.status === "completed") {
//          earnings += appointment.amount;
//        }
//      })
//      let patients = []
//      appointments.forEach((appointment) => {
//        if (appointment.status === "completed") {
//          patients.push(appointment.userData);
//        }
//      })
//      const dashData = {
//        earnings,
//        patients:patients.length,
//        appointments:appointments.length,
//        latestAppointments:appointments.reverse().slice(0,5)
//      }

//     res.json({
//       success: true,
//       dashData,
//     });
//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };/* =====================================================
//    GET DOCTOR PROFILE (DOCTOR PANEL)
//    GET /api/doctor/profile
// ===================================================== */
// const doctorProfile = async (req, res) => {
//   try {
//     // ⭐ middleware se doctor id
//     const docId = req.docId;

//     const profileData = await doctorModel
//       .findById(docId)
//       .select("-password"); // password hide

//     res.json({
//       success: true,
//       profileData
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };


// /* =====================================================
//    UPDATE DOCTOR PROFILE (DOCTOR PANEL)
//    POST /api/doctor/update-profile
// ===================================================== */
// const updateDoctorProfile = async (req, res) => {
//   try {
//     // ⭐ doctor id middleware se
//     const docId = req.docId;

//     const { fees, address, available } = req.body;

//     await doctorModel.findByIdAndUpdate(docId, {
//       fees,
//       address,
//       available
//     });

//     res.json({
//       success: true,
//       message: "Profile Updated"
//     });

//   } catch (error) {
//     console.log(error);
//     res.json({ success: false, message: error.message });
//   }
// };


// /* =====================================================
//    EXPORT ALL CONTROLLERS
// ===================================================== */
// export {
//   loginDoctor,
//   doctorList,
//   changeAvailability,
//   appointmentsDoctor,
//   appointmentcomplete,
//   appointmentcancel,
//   doctorDashboard,
//   doctorProfile,
//   updateDoctorProfile
// };


import doctorModel from "../models/doctorModel.js";
import appointmentModel from "../models/appointmentModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/* =====================================================
   DOCTOR LOGIN
===================================================== */
const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;

    const doctor = await doctorModel.findOne({ email });
    if (!doctor)
      return res.json({ success: false, message: "Invalid credentials" });

    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch)
      return res.json({ success: false, message: "Invalid credentials" });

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
   GET ALL DOCTORS (PATIENT SIDE)
===================================================== */
const doctorList = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select("-password -email");
    res.json({ success: true, doctors });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   CHANGE AVAILABILITY
===================================================== */
const changeAvailability = async (req, res) => {
  try {
    const doctor = await doctorModel.findById(req.docId);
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
===================================================== */
const appointmentsDoctor = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({ docId: req.docId });
    res.json({ success: true, appointments });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   COMPLETE APPOINTMENT
===================================================== */
const appointmentcomplete = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointment = await appointmentModel.findById(appointmentId);

    if (!appointment)
      return res.json({ success: false, message: "Appointment not found" });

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
   CANCEL APPOINTMENT
===================================================== */
const appointmentcancel = async (req, res) => {
  try {
    const { appointmentId } = req.body;
    const appointment = await appointmentModel.findById(appointmentId);

    if (!appointment)
      return res.json({ success: false, message: "Appointment not found" });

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
   DOCTOR DASHBOARD ⭐ FIXED
===================================================== */
const doctorDashboard = async (req, res) => {
  try {
    const appointments = (await appointmentModel.find({ docId: req.docId })) || [];

    let earnings = 0;
    let patients = [];

    appointments.forEach((item) => {
      if (item.isCompleted || item.payment || item.Payment || item.status === "completed") {
        earnings += item.amount || 0;
      }
      if (item.userId && !patients.includes(item.userId.toString())) {
        patients.push(item.userId.toString());
      }
    });

    const dashData = {
      earnings,
      patients: patients.length,
      appointments: appointments.length,
      latestAppointments: [...appointments].reverse().slice(0, 5),
    };

    res.json({ success: true, dashData });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   GET DOCTOR PROFILE
===================================================== */
const doctorProfile = async (req, res) => {
  try {
    const profileData = await doctorModel
      .findById(req.docId)
      .select("-password");

    res.json({ success: true, profileData });

  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

/* =====================================================
   UPDATE DOCTOR PROFILE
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

/* ===================================================== */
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
