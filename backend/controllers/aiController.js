// ==========================================
// AI Symptom Assessment Controller (aiController.js)
// Handles natural-language symptom evaluation using Google Gemini LLM & retrieves search history.
// ==========================================

import { analyzeSymptomsWithGemini } from "../services/geminiService.js";
import symptomHistoryModel from "../models/symptomHistoryModel.js";

/**
 * Controller to handle AI symptom analysis requests.
 * Route: POST /api/ai/symptom-check
 * Access: Private (authUser)
 */
export const checkSymptoms = async (req, res) => {
  try {
    const { symptoms } = req.body;
    const userId = req.userId;

    // Step 1: Validation - Check for empty or non-string input
    if (!symptoms || typeof symptoms !== "string" || !symptoms.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please describe your symptoms in detail."
      });
    }

    const trimmedSymptoms = symptoms.trim();

    // Step 2: Validation - Enforce minimum and maximum character length limits
    if (trimmedSymptoms.length < 5) {
      return res.status(400).json({
        success: false,
        message: "Symptom description is too short. Please provide at least 5 characters."
      });
    }

    if (trimmedSymptoms.length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Symptom description is too long. Please limit to 1000 characters."
      });
    }

    // Step 3: Invoke Google Gemini AI Service Engine
    const analysis = await analyzeSymptomsWithGemini(trimmedSymptoms);

    // Step 4: Persist assessment result to MongoDB history if user is authenticated
    if (userId) {
      const historyEntry = new symptomHistoryModel({
        userId,
        symptoms: trimmedSymptoms,
        analysis,
        date: Date.now()
      });
      await historyEntry.save();
    }

    // Step 5: Return structured JSON assessment
    return res.status(200).json({
      success: true,
      analysis
    });

  } catch (error) {
    console.error("AI Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: error.message || "An unexpected error occurred during AI analysis."
    });
  }
};

/**
 * Controller to fetch user's previous symptom assessment search history.
 * Route: GET /api/ai/history
 * Access: Private (authUser)
 */
export const getSymptomHistory = async (req, res) => {
  try {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ success: false, message: "User authentication required." });
    }

    // Fetch latest 10 symptom history entries sorted by date descending
    const history = await symptomHistoryModel
      .find({ userId })
      .sort({ date: -1 })
      .limit(10);

    return res.status(200).json({
      success: true,
      history
    });
  } catch (error) {
    console.error("Symptom History Error:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to fetch symptom history."
    });
  }
};
