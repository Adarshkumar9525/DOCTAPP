import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import { AppContext } from "../context/AppContext";

export default function AppointmentDetailScreen({ route, navigation }) {
  const { docId } = route.params;
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } =
    useContext(AppContext);

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");
  const [bookingLoading, setBookingLoading] = useState(false);

  const daysOfWeek = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  useEffect(() => {
    const doc = doctors.find((d) => d._id === docId);
    setDocInfo(doc);
  }, [doctors, docId]);

  // Generate available slots for next 7 days
  useEffect(() => {
    if (!docInfo) return;

    let today = new Date();
    let allSlots = [];

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(currentDate);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(currentDate.getMinutes() > 30 ? 30 : 0);
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear();
        const slotDateStr = `${day}_${month}_${year}`;

        const isBooked =
          docInfo.slots_booked &&
          docInfo.slots_booked[slotDateStr] &&
          docInfo.slots_booked[slotDateStr].includes(formattedTime);

        if (!isBooked) {
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime,
          });
        }

        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      allSlots.push(timeSlots);
    }

    setDocSlots(allSlots);
  }, [docInfo]);

  const handleBookAppointment = async () => {
    if (!token) {
      Alert.alert(
        "Login Required",
        "Please login first to book an appointment.",
        [
          { text: "Cancel" },
          { text: "Login", onPress: () => navigation.navigate("ProfileTab") },
        ]
      );
      return;
    }

    if (!slotTime) {
      Alert.alert("Select Time", "Please choose a time slot for consultation.");
      return;
    }

    try {
      setBookingLoading(true);
      const date = docSlots[slotIndex][0].datetime;
      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();
      const slotDate = `${day}_${month}_${year}`;

      const { data } = await axios.post(
        `${backendUrl}/api/user/book-appointment`,
        { docId, slotDate, slotTime },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (data.success) {
        Alert.alert("Success 🎉", "Appointment booked successfully!", [
          {
            text: "View Appointments",
            onPress: () => navigation.navigate("AppointmentsTab"),
          },
        ]);
        getDoctorsData();
      } else {
        Alert.alert("Booking Failed", data.message);
      }
    } catch (error) {
      Alert.alert("Error", error.response?.data?.message || error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  if (!docInfo) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#4f46e5" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Doctor Profile Card */}
      <View style={styles.profileCard}>
        <Image source={{ uri: docInfo.image }} style={styles.docImage} />
        <View style={styles.profileDetails}>
          <Text style={styles.docName}>{docInfo.name}</Text>
          <Text style={styles.docDegree}>
            {docInfo.degree} - {docInfo.speciality}
          </Text>
          <View style={styles.expPill}>
            <Text style={styles.expPillText}>{docInfo.experience}</Text>
          </View>
          <Text style={styles.docFees}>
            Fee: {currencySymbol}
            {docInfo.fees}
          </Text>
        </View>
      </View>

      {/* About Doctor */}
      <View style={styles.aboutCard}>
        <Text style={styles.aboutTitle}>About Doctor</Text>
        <Text style={styles.aboutText}>{docInfo.about}</Text>
      </View>

      {/* Booking Slot Selection */}
      <View style={styles.slotSection}>
        <Text style={styles.sectionTitle}>Select Date</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.dateList}
        >
          {docSlots.length > 0 &&
            docSlots.map((item, index) => {
              if (item.length === 0) return null;
              const dateObj = item[0].datetime;
              const isSelected = slotIndex === index;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.dateCard, isSelected && styles.dateCardActive]}
                  onPress={() => {
                    setSlotIndex(index);
                    setSlotTime("");
                  }}
                >
                  <Text
                    style={[styles.dayText, isSelected && styles.dayTextActive]}
                  >
                    {daysOfWeek[dateObj.getDay()]}
                  </Text>
                  <Text
                    style={[
                      styles.dateNumber,
                      isSelected && styles.dateNumberActive,
                    ]}
                  >
                    {dateObj.getDate()}
                  </Text>
                </TouchableOpacity>
              );
            })}
        </ScrollView>

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          Available Time Slots
        </Text>
        <View style={styles.timeGrid}>
          {docSlots.length > 0 && docSlots[slotIndex]?.length > 0 ? (
            docSlots[slotIndex].map((item, index) => {
              const isSelected = slotTime === item.time;
              return (
                <TouchableOpacity
                  key={index}
                  style={[styles.timeSlot, isSelected && styles.timeSlotActive]}
                  onPress={() => setSlotTime(item.time)}
                >
                  <Text
                    style={[
                      styles.timeSlotText,
                      isSelected && styles.timeSlotTextActive,
                    ]}
                  >
                    {item.time}
                  </Text>
                </TouchableOpacity>
              );
            })
          ) : (
            <Text style={styles.noSlotsText}>No slots available for this day</Text>
          )}
        </View>

        {/* Book Button */}
        <TouchableOpacity
          style={styles.bookButton}
          onPress={handleBookAppointment}
          disabled={bookingLoading}
        >
          {bookingLoading ? (
            <ActivityIndicator color="#ffffff" />
          ) : (
            <Text style={styles.bookButtonText}>Confirm & Book Appointment</Text>
          )}
        </TouchableOpacity>
      </View>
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  profileCard: {
    backgroundColor: "#ffffff",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
  },
  docImage: {
    width: 90,
    height: 90,
    borderRadius: 16,
    backgroundColor: "#f1f5f9",
  },
  profileDetails: {
    flex: 1,
    marginLeft: 14,
  },
  docName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#0f172a",
  },
  docDegree: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 2,
  },
  expPill: {
    backgroundColor: "#e0e7ff",
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    marginTop: 6,
  },
  expPillText: {
    fontSize: 10,
    fontWeight: "700",
    color: "#4f46e5",
  },
  docFees: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 6,
  },
  aboutCard: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginBottom: 16,
  },
  aboutTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 6,
  },
  aboutText: {
    fontSize: 13,
    color: "#475569",
    lineHeight: 18,
  },
  slotSection: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: "#e2e8f0",
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 10,
  },
  dateList: {
    flexDirection: "row",
    gap: 8,
    paddingBottom: 4,
  },
  dateCard: {
    width: 58,
    height: 68,
    borderRadius: 14,
    backgroundColor: "#f1f5f9",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 8,
  },
  dateCardActive: {
    backgroundColor: "#4f46e5",
  },
  dayText: {
    fontSize: 11,
    fontWeight: "600",
    color: "#64748b",
  },
  dayTextActive: {
    color: "#c7d2fe",
  },
  dateNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0f172a",
    marginTop: 2,
  },
  dateNumberActive: {
    color: "#ffffff",
  },
  timeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginTop: 6,
  },
  timeSlot: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    backgroundColor: "#ffffff",
  },
  timeSlotActive: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  timeSlotText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#334155",
  },
  timeSlotTextActive: {
    color: "#ffffff",
  },
  noSlotsText: {
    fontSize: 12,
    color: "#94a3b8",
    paddingVertical: 8,
  },
  bookButton: {
    backgroundColor: "#4f46e5",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 20,
  },
  bookButtonText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "700",
  },
});
