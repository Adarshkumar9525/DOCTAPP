// ==========================================
// AI Symptom Checker Direct Routes (aiRoutes.js)
// ==========================================

import express from "express";
import { checkSymptoms, getSymptomHistory } from "../controllers/aiController.js";
import authUser from "../middlewares/authUser.js";

const aiRouter = express.Router();

// Route: POST /api/ai/symptom-check -> Protected by authUser JWT middleware
// Analyzes user symptoms via Google Gemini LLM
aiRouter.post("/symptom-check", authUser, checkSymptoms);

// Route: GET /api/ai/history -> Protected by authUser JWT middleware
// Fetches previous symptom triage history for logged-in user
aiRouter.get("/history", authUser, getSymptomHistory);

export default aiRouter;
