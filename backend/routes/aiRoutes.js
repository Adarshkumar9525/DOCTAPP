import express from "express";
import { checkSymptoms, getSymptomHistory } from "../controllers/aiController.js";
import authUser from "../middlewares/authUser.js";

const aiRouter = express.Router();

// POST /api/ai/symptom-check -> Protected by JWT authUser middleware
aiRouter.post("/symptom-check", authUser, checkSymptoms);

// GET /api/ai/history -> Protected by JWT authUser middleware
aiRouter.get("/history", authUser, getSymptomHistory);

export default aiRouter;
