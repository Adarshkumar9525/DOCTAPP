import mongoose from "mongoose";

const symptomHistorySchema = new mongoose.Schema(
  {
    userId: { type: String, required: true },
    symptoms: { type: String, required: true },
    analysis: { type: Object, required: true },
    date: { type: Number, default: Date.now }
  },
  { timestamps: true }
);

const symptomHistoryModel =
  mongoose.models.symptomHistory ||
  mongoose.model("symptomHistory", symptomHistorySchema);

export default symptomHistoryModel;
