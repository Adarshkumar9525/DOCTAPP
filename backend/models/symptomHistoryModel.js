// ==========================================
// Symptom History Data Schema Model (symptomHistoryModel.js)
// ==========================================

import mongoose from "mongoose";

/**
 * Mongoose Schema definition for storing AI Symptom Assessment History.
 * Records patient input symptoms text alongside the structured Gemini AI analysis output.
 */
const symptomHistorySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },         // Patient MongoDB User ID
    symptoms: { type: String, required: true },       // Natural language symptom text provided by user
    analysis: { type: Object, required: true },       // Structured JSON triage result returned by Gemini AI
    date: { type: Number, default: Date.now }         // Epoch timestamp of analysis
  },
  { timestamps: true }                                 // Automatically manages createdAt and updatedAt fields
);

// Reuse existing model instance if registered
const symptomHistoryModel =
  mongoose.models.symptomHistory ||
  mongoose.model("symptomHistory", symptomHistorySchema);

export default symptomHistoryModel;
