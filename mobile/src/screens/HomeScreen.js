import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppContext } from "../context/AppContext";

const SPECIALTIES = [
  { name: "General physician", icon: "medkit" },
  { name: "Gynecologist", icon: "woman" },
  { name: "Dermatologist", icon: "sparkles" },
  { name: "Pediatricians", icon: "happy" },
  { name: "Neurologist", icon: "pulse" },
  { name: "Gastroenterologist", icon: "bandage" },
];

export default function HomeScreen({ navigation }) {
  const { doctors, currencySymbol, loading, getDoctorsData, userData } =
    useContext(AppContext);

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={loading} onRefresh={getDoctorsData} />
      }
    >
      {/* Header Greeting */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greetingSubtitle}>Welcome back,</Text>
          <Text style={styles.greetingTitle}>
            {userData?.name ? userData.name : "Find Your Doctor"}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.profileBtn}
          onPress={() => navigation.navigate("ProfileTab")}
        >
          {userData?.image ? (
            <Image source={{ uri: userData.image }} style={styles.profilePic} />
          ) : (
            <Ionicons name="person-circle" size={40} color="#4f46e5" />
          )}
        </TouchableOpacity>
      </View>

      {/* Hero Banner with AI CTA */}
      <View style={styles.heroCard}>
        <View style={styles.heroContent}>
          <View style={styles.heroBadge}>
            <Ionicons name="sparkles" size={14} color="#a5b4fc" />
            <Text style={styles.heroBadgeText}>AI Healthcare</Text>
          </View>
          <Text style={styles.heroTitle}>Check Symptoms with Gemini AI</Text>
          <Text style={styles.heroSubtitle}>
            Get instant analysis & specialist recommendation.
          </Text>
          <TouchableOpacity
            style={styles.heroBtn}
            onPress={() => navigation.navigate("SymptomCheckerTab")}
          >
            <Text style={styles.heroBtnText}>Start AI Check</Text>
            <Ionicons name="arrow-forward" size={16} color="#4f46e5" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Specialties Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Medical Specialties</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("DoctorsTab", { speciality: null })}
        >
          <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.specialtiesList}
      >
        {SPECIALTIES.map((item, idx) => (
          <TouchableOpacity
            key={idx}
            style={styles.specialtyItem}
            onPress={() =>
              navigation.navigate("DoctorsTab", { speciality: item.name })
            }
          >
            <View style={styles.specialtyIconBox}>
              <Ionicons name={item.icon} size={24} color="#4f46e5" />
            </View>
            <Text style={styles.specialtyName} numberOfLines={1}>
              {item.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Top Doctors Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Top Doctors to Book</Text>
        <TouchableOpacity
          onPress={() => navigation.navigate("DoctorsTab", { speciality: null })}
        >
          <Text style={styles.seeAllText}>View All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.doctorGrid}>
        {doctors.slice(0, 6).map((doc) => (
          <TouchableOpacity
            key={doc._id}
            style={styles.doctorCard}
            onPress={() =>
              navigation.navigate("AppointmentDetail", { docId: doc._id })
            }
          >
            <Image source={{ uri: doc.image }} style={styles.doctorImage} />
            <View style={styles.doctorInfo}>
              <View style={styles.statusRow}>
                <View
                  style={[
                    styles.statusDot,
                    { backgroundColor: doc.available !== false ? "#10b981" : "#94a3b8" },
                  ]}
                />
                <Text style={styles.statusText}>
                  {doc.available !== false ? "Available" : "Unavailable"}
                </Text>
              </View>
              <Text style={styles.doctorName} numberOfLines={1}>
                {doc.name}
              </Text>
              <Text style={styles.doctorSpeciality}>{doc.speciality}</Text>
              <Text style={styles.doctorFee}>
                {currencySymbol}
                {doc.fees} / consultation
              </Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
    paddingHorizontal: 16,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 18,
    marginBottom: 16,
  },
  greetingSubtitle: {
    fontSize: 13,
    color: "#64748b",
  },
  greetingTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#0f172a",
  },
  profileBtn: {
    padding: 2,
  },
  profilePic: {
    width: 42,
    height: 42,
    borderRadius: 21,
  },
  heroCard: {
    backgroundColor: "#1e1b4b",
    borderRadius: 20,
    padding: 20,
    marginBottom: 24,
    shadowColor: "#4f46e5",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 4,
  },
  heroContent: {
    alignItems: "flex-start",
  },
  heroBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: "rgba(255, 255, 255, 0.12)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    marginBottom: 10,
  },
  heroBadgeText: {
    color: "#c7d2fe",
    fontSize: 11,
    fontWeight: "600",
  },
  heroTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 12,
    color: "#c7d2fe",
    marginBottom: 14,
  },
  heroBtn: {
    backgroundColor: "#ffffff",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },
  heroBtnText: {
    color: "#4f46e5",
    fontSize: 13,
    fontWeight: "700",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0f172a",
  },
  seeAllText: {
    fontSize: 13,
    color: "#4f46e5",
    fontWeight: "600",
  },
  specialtiesList: {
    paddingRight: 16,
    marginBottom: 24,
  },
  specialtyItem: {
    alignItems: "center",
    marginRight: 14,
    width: 80,
  },
  specialtyIconBox: {
    width: 58,
    height: 58,
    borderRadius: 18,
    backgroundColor: "#eef2ff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
  },
  specialtyName: {
    fontSize: 11,
    fontWeight: "600",
    color: "#334155",
    textAlign: "center",
  },
  doctorGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  doctorCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 14,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  doctorImage: {
    width: "100%",
    height: 120,
    backgroundColor: "#f1f5f9",
  },
  doctorInfo: {
    padding: 10,
  },
  statusRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  statusText: {
    fontSize: 10,
    color: "#64748b",
    fontWeight: "500",
  },
  doctorName: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 2,
  },
  doctorSpeciality: {
    fontSize: 11,
    color: "#64748b",
    marginBottom: 4,
  },
  doctorFee: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4f46e5",
  },
});
