import React, { useContext, useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { AppContext } from "../context/AppContext";

export default function AppointmentsScreen({ navigation }) {
  const { backendUrl, token, currencySymbol } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchAppointments = async () => {
    if (!token) return;

    try {
      setLoading(true);
      const { data } = await axios.get(`${backendUrl}/api/user/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setAppointments(data.appointments.reverse());
      }
    } catch (error) {
      console.log("Error loading appointments:", error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, [token]);

  const handleCancelAppointment = async (appointmentId) => {
    Alert.alert(
      "Cancel Appointment",
      "Are you sure you want to cancel this booking?",
      [
        { text: "No", style: "cancel" },
        {
          text: "Yes, Cancel",
          style: "destructive",
          onPress: async () => {
            try {
              const { data } = await axios.post(
                `${backendUrl}/api/user/cancel-appointment`,
                { appointmentId },
                { headers: { Authorization: `Bearer ${token}` } }
              );

              if (data.success) {
                Alert.alert("Cancelled", "Appointment has been cancelled.");
                fetchAppointments();
              } else {
                Alert.alert("Notice", data.message);
              }
            } catch (err) {
              Alert.alert("Error", err.message);
            }
          },
        },
      ]
    );
  };

  if (!token) {
    return (
      <View style={styles.centerContainer}>
        <Ionicons name="calendar-outline" size={54} color="#94a3b8" />
        <Text style={styles.loginTitle}>Track Your Appointments</Text>
        <Text style={styles.loginSubtitle}>
          Login to view and manage your booked doctor consultations.
        </Text>
        <TouchableOpacity
          style={styles.loginBtn}
          onPress={() => navigation.navigate("ProfileTab")}
        >
          <Text style={styles.loginBtnText}>Login Now</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const renderItem = ({ item }) => {
    const doc = item.docData || {};
    return (
      <View style={styles.card}>
        <Image source={{ uri: doc.image }} style={styles.docImage} />
        <View style={styles.cardDetails}>
          <Text style={styles.docName}>{doc.name}</Text>
          <Text style={styles.docSpeciality}>{doc.speciality}</Text>

          <View style={styles.timeRow}>
            <Ionicons name="calendar" size={13} color="#4f46e5" />
            <Text style={styles.timeText}>
              Date: {item.slotDate?.replaceAll("_", "/")} | {item.slotTime}
            </Text>
          </View>

          <Text style={styles.feeText}>
            Fee: {currencySymbol}
            {item.amount}
          </Text>

          {/* Status and Action Buttons */}
          <View style={styles.actionsRow}>
            {item.cancelled ? (
              <View style={styles.cancelledBadge}>
                <Text style={styles.cancelledText}>Cancelled</Text>
              </View>
            ) : item.isCompleted ? (
              <View style={styles.completedBadge}>
                <Text style={styles.completedText}>Completed</Text>
              </View>
            ) : (
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => handleCancelAppointment(item._id)}
              >
                <Text style={styles.cancelBtnText}>Cancel Booking</Text>
              </TouchableOpacity>
            )}

            {item.payment ? (
              <View style={styles.paidBadge}>
                <Text style={styles.paidText}>Paid</Text>
              </View>
            ) : (
              !item.cancelled &&
              !item.isCompleted && (
                <View style={styles.unpaidBadge}>
                  <Text style={styles.unpaidText}>Pay at Clinic</Text>
                </View>
              )
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={appointments}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={loading} onRefresh={fetchAppointments} />
        }
        ListEmptyComponent={
          !loading && (
            <View style={styles.emptyContainer}>
              <Ionicons name="calendar" size={44} color="#cbd5e1" />
              <Text style={styles.emptyTitle}>No appointments found</Text>
              <Text style={styles.emptySubtitle}>
                You haven't booked any consultations yet.
              </Text>
            </View>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  list: {
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
    backgroundColor: "#f8fafc",
  },
  loginTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 14,
  },
  loginSubtitle: {
    fontSize: 13,
    color: "#64748b",
    textAlign: "center",
    marginTop: 6,
    marginBottom: 20,
    lineHeight: 18,
  },
  loginBtn: {
    backgroundColor: "#4f46e5",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
  },
  loginBtnText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 12,
    flexDirection: "row",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 12,
  },
  docImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
  },
  cardDetails: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "space-between",
  },
  docName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
  },
  docSpeciality: {
    fontSize: 11,
    color: "#64748b",
  },
  timeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginVertical: 4,
  },
  timeText: {
    fontSize: 11,
    color: "#334155",
    fontWeight: "600",
  },
  feeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#0f172a",
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  cancelBtn: {
    borderWidth: 1,
    borderColor: "#f87171",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cancelBtnText: {
    color: "#ef4444",
    fontSize: 11,
    fontWeight: "600",
  },
  cancelledBadge: {
    backgroundColor: "#fee2e2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  cancelledText: {
    color: "#dc2626",
    fontSize: 11,
    fontWeight: "600",
  },
  completedBadge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  completedText: {
    color: "#16a34a",
    fontSize: 11,
    fontWeight: "600",
  },
  paidBadge: {
    backgroundColor: "#dcfce7",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  paidText: {
    color: "#16a34a",
    fontSize: 11,
    fontWeight: "600",
  },
  unpaidBadge: {
    backgroundColor: "#f1f5f9",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  unpaidText: {
    color: "#64748b",
    fontSize: 11,
    fontWeight: "600",
  },
  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 60,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#334155",
    marginTop: 10,
  },
  emptySubtitle: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
  },
});
