import React, { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, 
  Sparkles, 
  Mic, 
  MicOff, 
  Send, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Stethoscope, 
  ArrowRight, 
  Copy, 
  Download, 
  History, 
  RotateCcw,
  Activity,
  HeartPulse,
  Info
} from "lucide-react";

const symptomChips = [
  "Fever, cough & headache for 2 days",
  "Severe stomach pain after meals & nausea",
  "Persistent skin rash & intense itching",
  "Shortness of breath & chest tightness",
  "Joint pain & stiffness in the morning",
  "Frequent dizziness & fatigue"
];

const SymptomChecker = () => {
  const { backendUrl, token } = useContext(AppContext);
  const navigate = useNavigate();

  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [history, setHistory] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);

  const loadingStepsMessages = [
    "Analyzing reported clinical symptoms...",
    "Evaluating risk factors & urgency levels...",
    "Matching specialized medical domains...",
    "Formulating self-care & triage recommendations..."
  ];

  /* Fetch Previous Symptom History with Dual Endpoint Support */
  const fetchHistory = async () => {
    if (!token) return;
    try {
      let res;
      try {
        res = await axios.get(`${backendUrl}/api/ai/history`, {
          headers: { Authorization: `Bearer ${token}` }
        });
      } catch (err) {
        if (err.response?.status === 404) {
          res = await axios.get(`${backendUrl}/api/user/ai-history`, {
            headers: { Authorization: `Bearer ${token}` }
          });
        } else {
          throw err;
        }
      }

      if (res?.data?.success) {
        setHistory(res.data.history || []);
      }
    } catch (err) {
      console.log("Failed to fetch symptom history");
    }
  };

  useEffect(() => {
    if (token) fetchHistory();
  }, [token]);

  /* Speech Recognition Dictation */
  const toggleVoiceInput = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      toast.warn("Voice dictation is not supported on this browser.");
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        toast.info("Listening... Speak your symptoms now.");
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setSymptoms((prev) => (prev ? `${prev} ${transcript}` : transcript));
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
        toast.error("Could not capture voice input. Please try again.");
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (e) {
      setIsListening(false);
    }
  };

  /* Submit Handler with Dual Endpoint Fallback (Handles Render 404 until git push) */
  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();

    if (!token) {
      toast.warn("Please log in to use the AI Symptom Checker.");
      return navigate("/login");
    }

    if (!symptoms.trim() || symptoms.trim().length < 5) {
      return toast.error("Please describe your symptoms in at least 5 characters.");
    }

    setLoading(true);
    setAnalysis(null);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < loadingStepsMessages.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      let res;
      try {
        // Try Primary Route /api/ai/symptom-check
        res = await axios.post(
          `${backendUrl}/api/ai/symptom-check`,
          { symptoms: symptoms.trim() },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        if (err.response?.status === 404) {
          // Fallback to /api/user/symptom-check
          res = await axios.post(
            `${backendUrl}/api/user/symptom-check`,
            { symptoms: symptoms.trim() },
            { headers: { Authorization: `Bearer ${token}` } }
          );
        } else {
          throw err;
        }
      }

      if (res?.data?.success) {
        setAnalysis(res.data.analysis);
        toast.success("Symptom analysis generated!");
        fetchHistory();
      } else {
        toast.error(res?.data?.message || "Failed to complete AI analysis.");
      }
    } catch (err) {
      if (err.response?.status === 404) {
        toast.error("Backend AI service route not deployed yet. Please deploy the latest backend code to Render.");
      } else {
        toast.error(err.response?.data?.message || "AI Analysis service failed.");
      }
    } finally {
      clearInterval(stepInterval);
      setLoading(false);
    }
  };

  /* Copy Analysis to Clipboard */
  const copyToClipboard = () => {
    if (!analysis) return;
    const text = `Doctapp AI Medical Analysis:\nSymptoms: ${symptoms}\nUrgency: ${analysis.urgency}\nPossible Conditions: ${analysis.possibleConditions.join(", ")}\nRecommended Doctor: ${analysis.recommendedDoctor}\nRecommendations: ${analysis.recommendations.join("; ")}`;
    navigator.clipboard.writeText(text);
    toast.success("Analysis copied to clipboard!");
  };

  /* Download Report as Text Document */
  const downloadReport = () => {
    if (!analysis) return;
    const content = `================================================
DOCTAPP AI SYMPTOM CHECKER REPORT
Date: ${new Date().toLocaleString()}
================================================

REPORTED SYMPTOMS:
${symptoms}

ANALYSIS SUMMARY:
- Urgency Level: ${analysis.urgency}
- Confidence Score: ${analysis.confidence}%
- Recommended Specialist: ${analysis.recommendedDoctor}

POSSIBLE HEALTH CONDITIONS:
${analysis.possibleConditions.map((c) => `• ${c}`).join("\n")}

SELF-CARE RECOMMENDATIONS:
${analysis.recommendations.map((r) => `• ${r}`).join("\n")}

WARNING SIGNS / RED FLAGS:
${analysis.warningSigns.map((w) => `• ${w}`).join("\n")}

MEDICAL DISCLAIMER:
${analysis.disclaimer}
`;

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Doctapp_AI_Symptom_Report_${Date.now()}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    toast.success("Report downloaded!");
  };

  /* Get Urgency Badge Styling */
  const getUrgencyBadge = (urgency) => {
    switch (urgency) {
      case "Emergency":
        return { bg: "bg-rose-500", text: "text-white", border: "border-rose-600", icon: AlertTriangle, label: "EMERGENCY — SEEK IMMEDIATE CARE" };
      case "High":
        return { bg: "bg-orange-500", text: "text-white", border: "border-orange-600", icon: ShieldAlert, label: "HIGH URGENCY — CONSULT DOCTOR SOON" };
      case "Medium":
        return { bg: "bg-amber-500", text: "text-white", border: "border-amber-600", icon: Activity, label: "MEDIUM URGENCY — SCHEDULE APPOINTMENT" };
      default:
        return { bg: "bg-emerald-500", text: "text-white", border: "border-emerald-600", icon: HeartPulse, label: "LOW URGENCY — MONITOR SYMPTOMS" };
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 max-w-5xl mx-auto text-left"
    >
      {/* Hero Header */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-indigo-200 text-xs font-semibold">
              <Bot className="w-4 h-4 text-indigo-400" />
              <span>Powered by Google Gemini AI 2.5</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              AI-Powered Symptom Triage
            </h1>
            <p className="text-indigo-200/80 text-sm leading-relaxed">
              Describe your health symptoms in natural language. Our clinical AI assistant will analyze urgency levels and recommend the right medical specialist.
            </p>
          </div>

          {token && history.length > 0 && (
            <button
              onClick={() => setShowHistory((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 rounded-2xl backdrop-blur-md border border-white/20 text-xs font-bold transition-all self-start md:self-auto"
            >
              <History className="w-4 h-4" />
              <span>{showHistory ? "Hide History" : `Previous Checks (${history.length})`}</span>
            </button>
          )}
        </div>
      </div>

      {/* Previous History Drawer */}
      <AnimatePresence>
        {showHistory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm space-y-4 overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                <History className="w-4 h-4 text-indigo-600" />
                Your Recent AI Symptom Checks
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {history.map((item, index) => (
                <div
                  key={item._id || index}
                  onClick={() => {
                    setSymptoms(item.symptoms);
                    setAnalysis(item.analysis);
                    setShowHistory(false);
                  }}
                  className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 cursor-pointer hover:bg-indigo-50/60 hover:border-indigo-200 transition-all text-left space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-slate-400">
                      {new Date(item.date).toLocaleDateString()}
                    </span>
                    <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-600">
                      {item.analysis?.recommendedDoctor}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-slate-800 line-clamp-2">
                    "{item.symptoms}"
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Input Section */}
      <div className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6">
        <form onSubmit={handleAnalyze} className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center gap-2">
              <Stethoscope className="w-4 h-4 text-indigo-600" />
              Describe your symptoms
            </label>
            <span className="text-xs font-medium text-slate-400">
              {symptoms.length}/1000 chars
            </span>
          </div>

          <div className="relative">
            <textarea
              rows={4}
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g. I have had a high fever, severe headache, and body aches for the past 2 days..."
              maxLength={1000}
              className="w-full bg-slate-50 border border-slate-200/80 rounded-2xl p-4 text-sm font-medium text-slate-800 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />

            {/* Voice Dictation Button */}
            <button
              type="button"
              onClick={toggleVoiceInput}
              className={`absolute right-4 bottom-4 p-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                isListening
                  ? "bg-rose-500 text-white animate-pulse shadow-md"
                  : "bg-slate-200 text-slate-700 hover:bg-slate-300"
              }`}
              title="Voice Dictation"
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              <span className="hidden sm:inline">{isListening ? "Listening..." : "Dictate"}</span>
            </button>
          </div>

          {/* Quick Symptom Preset Chips */}
          <div className="space-y-2 pt-1">
            <span className="text-xs font-bold text-slate-400 block">Or select common symptom combinations:</span>
            <div className="flex flex-wrap items-center gap-2">
              {symptomChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSymptoms(chip)}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-medium hover:bg-indigo-50 hover:text-indigo-600 hover:border-indigo-200 border border-slate-200/60 transition-all"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-2 flex items-center justify-between">
            {symptoms && (
              <button
                type="button"
                onClick={() => {
                  setSymptoms("");
                  setAnalysis(null);
                }}
                className="text-xs font-bold text-slate-400 hover:text-slate-600 flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear Input
              </button>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading || !symptoms.trim()}
              className={`ml-auto glass-button text-white font-bold text-sm px-8 py-3.5 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/25 ${
                loading || !symptoms.trim() ? "opacity-50 cursor-not-allowed" : ""
              }`}
            >
              <Sparkles className="w-4 h-4" />
              <span>{loading ? "Analyzing Symptoms..." : "Analyze Symptoms with AI"}</span>
              <Send className="w-4 h-4" />
            </motion.button>
          </div>
        </form>
      </div>

      {/* Loading Skeleton & Phrase Simulation */}
      {loading && (
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl border border-slate-200/80 p-8 shadow-sm space-y-6 text-center"
        >
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <Activity className="w-8 h-8" />
          </div>
          <div className="space-y-2 max-w-md mx-auto">
            <h3 className="text-lg font-bold text-slate-800 animate-pulse">
              {loadingStepsMessages[loadingStep]}
            </h3>
            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
              <div
                className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                style={{ width: `${((loadingStep + 1) / loadingStepsMessages.length) * 100}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}

      {/* Analysis Result Display */}
      {analysis && !loading && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          {/* Urgency Badge Header */}
          {(() => {
            const badge = getUrgencyBadge(analysis.urgency);
            const BadgeIcon = badge.icon;
            return (
              <div className={`p-4 sm:p-5 rounded-3xl ${badge.bg} ${badge.text} shadow-xl flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <BadgeIcon className="w-6 h-6 flex-shrink-0" />
                  <span className="text-sm sm:text-base font-extrabold tracking-wide">
                    {badge.label}
                  </span>
                </div>
                <span className="text-xs font-bold bg-white/20 px-3 py-1 rounded-full backdrop-blur-md">
                  Triage Level: {analysis.urgency}
                </span>
              </div>
            );
          })()}

          {/* Grid Result Cards */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            
            {/* Recommended Specialist Card */}
            <div className="md:col-span-6 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md inline-block">
                  Recommended Specialist
                </span>
                <h3 className="text-2xl font-black text-slate-900">
                  {analysis.recommendedDoctor}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed">
                  Based on your symptoms, we strongly recommend consulting a certified doctor specializing in {analysis.recommendedDoctor}.
                </p>
              </div>

              {/* Direct Doctor Booking CTA */}
              <button
                onClick={() => {
                  navigate(`/doctors/${analysis.recommendedDoctor}`);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="w-full glass-button text-white font-bold text-xs py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-md"
              >
                <Stethoscope className="w-4 h-4" />
                <span>Book Appointment with {analysis.recommendedDoctor}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Confidence Score & Possible Conditions */}
            <div className="md:col-span-6 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-5">
              <div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                  <span>AI Assessment Confidence</span>
                  <span className="text-indigo-600">{analysis.confidence}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden">
                  <div
                    className="bg-indigo-600 h-2.5 rounded-full transition-all duration-700"
                    style={{ width: `${analysis.confidence}%` }}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Possible Health Conditions</span>
                <div className="flex flex-wrap gap-2">
                  {analysis.possibleConditions.map((cond, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold border border-slate-200"
                    >
                      • {cond}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Self-Care Recommendations */}
            <div className="md:col-span-6 bg-white rounded-3xl border border-slate-200/80 p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-3">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                Self-Care Recommendations
              </h3>
              <ul className="space-y-2.5 text-xs text-slate-600 font-medium">
                {analysis.recommendations.map((rec, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Warning Signs / Red Flags */}
            <div className="md:col-span-6 bg-rose-50/60 rounded-3xl border border-rose-100 p-6 shadow-sm space-y-3">
              <h3 className="text-sm font-bold text-rose-900 flex items-center gap-2 border-b border-rose-100 pb-3">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                Red Flags / Warning Signs
              </h3>
              <ul className="space-y-2.5 text-xs text-rose-800 font-medium">
                {analysis.warningSigns.map((warn, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-white/80 p-2.5 rounded-xl border border-rose-100">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 mt-1.5 flex-shrink-0" />
                    <span>{warn}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Action Bar (Copy, Download, Share) */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-4 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                onClick={copyToClipboard}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Result</span>
              </button>

              <button
                onClick={downloadReport}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Report</span>
              </button>
            </div>

            <div className="text-xs text-slate-400 font-medium">
              Generated: {new Date().toLocaleTimeString()}
            </div>
          </div>

          {/* Medical Disclaimer Box */}
          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3">
            <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Medical Disclaimer:</strong> {analysis.disclaimer}
            </p>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default SymptomChecker;
