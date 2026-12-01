import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { AppContext } from "../context/AppContext";

export default function SymptomCheckerScreen({ navigation }) {
  const { backendUrl, token } = useContext(AppContext);

  const [symptoms, setSymptoms] = useState("");
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleAnalyze = async () => {
    if (!token) {
      Alert.alert(
        "Login Required",
        "Please login to use the AI Symptom Checker.",
        [
          { text: "Cancel" },
          { text: "Login", onPress: () => navigation.navigate("ProfileTab") },
        ]
      );
      return;
    }

    if (symptoms.trim().length < 5) {
      Alert.alert(
        "Describe Symptoms",
        "Please provide more detail about your symptoms (at least 5 characters)."
      );
      return;
    }

    try {
      setLoading(true);
      setAnalysis(null);

      // Attempt AI check endpoint
      let res;
      try {
        res = await axios.post(
          `${backendUrl}/api/ai/symptom-check`,
          { symptoms },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } catch (err) {
        // Fallback endpoint if route is mounted under user
        res = await axios.post(
          `${backendUrl}/api/user/symptom-check`,
          { symptoms },
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }

      if (res.data?.success) {
        setAnalysis(res.data.analysis);
      } else {
        Alert.alert(
          "Analysis Notice",
          res.data?.message || "Unable to complete triage. Please try again."
        );
      }
    } catch (error) {
      Alert.alert(
        "Service Notice",
        error.response?.data?.message ||
          "AI service currently unavailable. Please consult a doctor."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Intro Header */}
      <View style={styles.headerBox}>
        <View style={styles.iconCircle}>
          <Ionicons name="sparkles" size={24} color="#4f46e5" />
        </View>
        <Text style={styles.headerTitle}>AI Medical Assistant</Text>
        <Text style={styles.headerSubtitle}>
          Powered by Google Gemini. Describe your symptoms in plain words for
          instant assessment and specialist matching.
        </Text>
      </View>

      {/* Input Box */}
      <View style={styles.card}>
        <Text style={styles.inputLabel}>What are you feeling?</Text>
        <TextInput
          style={styles.textArea}
          multiline
          numberOfLines={4}
          placeholder="e.g., I have had a severe throbbing headache and slight fever since yesterday..."
          placeholderTextColor="#94a3b8"
          value={symptoms}
          onChangeText={setSymptoms}
        />

        <TouchableOpacity
          style={styles.analyzeBtn}
          onPress={handleAnalyze}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <>
              <Ionicons name="flash" size={18} color="#ffffff" />
              <Text style={styles.analyzeBtnText}>Analyze Symptoms</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      {/* AI Result Card */}
      {analysis && (
        <View style={styles.resultCard}>
          <View style={styles.resultHeader}>
            <Ionicons name="shield-checkmark" size={22} color="#10b981" />
            <Text style={styles.resultTitle}>Preliminary Assessment</Text>
          </View>

          {/* Recommended Specialist */}
          {analysis.recommendedDoctor && (
            <View style={styles.recommendBox}>
              <Text style={styles.recommendLabel}>Recommended Specialist:</Text>
              <Text style={styles.recommendDoctor}>
                {analysis.recommendedDoctor}
              </Text>
              <TouchableOpacity
                style={styles.findDoctorBtn}
                onPress={() =>
                  navigation.navigate("DoctorsTab", {
                    speciality: analysis.recommendedDoctor,
                  })
                }
              >
                <Text style={styles.findDoctorBtnText}>
                  Find {analysis.recommendedDoctor}s →
                </Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Possible Conditions */}
          {analysis.possibleConditions?.length > 0 && (
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionHeading}>Possible Causes:</Text>
              {analysis.possibleConditions.map((cond, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{cond}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Recommendations */}
          {analysis.recommendations?.length > 0 && (
            <View style={styles.sectionBlock}>
              <Text style={styles.sectionHeading}>Next Steps:</Text>
              {analysis.recommendations.map((rec, idx) => (
                <View key={idx} style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{rec}</Text>
                </View>
              ))}
            </View>
          )}

          {/* Warning Signs */}
          {analysis.warningSigns?.length > 0 && (
            <View style={styles.warningBox}>
              <Ionicons name="alert-circle" size={18} color="#dc2626" />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text style={styles.warningTitle}>Warning Signs:</Text>
                {analysis.warningSigns.map((warn, idx) => (
                  <Text key={idx} style={styles.warningText}>
                    - {warn}
                  </Text>
                ))}
              </View>
            </View>
          )}

          {/* Medical Disclaimer */}
          <Text style={styles.disclaimerText}>
            Disclaimer: This AI analysis is for informational triage purposes
            only and does not constitute a formal diagnosis or medical advice.
          </Text>
        </View>
      )}
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    padding: 16,
  },
  headerBox: {
    alignItems: "center",
    marginVertical: 14,
    paddingHorizontal: 12,
  },
  iconCircle: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: "#e0e7ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: "#64748b",
    textAlign: "center",
    lineHeight: 18,
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 8,
  },
  textArea: {
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 12,
    fontSize: 13,
    color: "#0f172a",
    minHeight: 100,
    textAlignVertical: "top",
  },
  analyzeBtn: {
    backgroundColor: "#4f46e5",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 14,
    gap: 6,
  },
  analyzeBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  resultCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  resultHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 10,
    marginBottom: 12,
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
  },
  recommendBox: {
    backgroundColor: "#f0fdf4",
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#bbf7d0",
    marginBottom: 12,
  },
  recommendLabel: {
    fontSize: 11,
    color: "#166534",
    fontWeight: "600",
  },
  recommendDoctor: {
    fontSize: 16,
    fontWeight: "700",
    color: "#15803d",
    marginTop: 2,
    marginBottom: 8,
  },
  findDoctorBtn: {
    backgroundColor: "#16a34a",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    alignSelf: "flex-start",
  },
  findDoctorBtnText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "700",
  },
  sectionBlock: {
    marginBottom: 12,
  },
  sectionHeading: {
    fontSize: 13,
    fontWeight: "700",
    color: "#334155",
    marginBottom: 4,
  },
  bulletRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 3,
  },
  bulletDot: {
    fontSize: 14,
    color: "#4f46e5",
    marginRight: 6,
  },
  bulletText: {
    fontSize: 12,
    color: "#475569",
    flex: 1,
    lineHeight: 18,
  },
  warningBox: {
    backgroundColor: "#fef2f2",
    borderRadius: 10,
    padding: 10,
    flexDirection: "row",
    alignItems: "flex-start",
    borderWidth: 1,
    borderColor: "#fecaca",
    marginVertical: 8,
  },
  warningTitle: {
    fontSize: 12,
    fontWeight: "700",
    color: "#b91c1c",
  },
  warningText: {
    fontSize: 11,
    color: "#dc2626",
    marginTop: 2,
  },
  disclaimerText: {
    fontSize: 10,
    color: "#94a3b8",
    fontStyle: "italic",
    textAlign: "center",
    marginTop: 10,
  },
});
