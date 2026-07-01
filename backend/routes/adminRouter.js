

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

// ✅ Add doctor with image
adminRouter.post(
  "/add-doctor",
  authAdmin,               // 🔥 pehle auth
  upload.single("image"),  // 🔥 same field name
  addDoctor
);

adminRouter.post("/login-admin", loginAdmin);
adminRouter.post("/all-doctors", authAdmin, allDoctors);
adminRouter.post("/change-availability", authAdmin, changeAvailability);
adminRouter.get("/appointments", authAdmin, appointmentsAdmin);
adminRouter.post("/cancel-appointment", authAdmin,appointmentCancel);
adminRouter.get("/dashboard", authAdmin, adminDashboard);
export default adminRouter;
