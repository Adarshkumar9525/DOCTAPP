import React, { useContext, useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  Image,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppContext } from "../context/AppContext";

const SPECIALTIES = [
  "All",
  "General physician",
  "Gynecologist",
  "Dermatologist",
  "Pediatricians",
  "Neurologist",
  "Gastroenterologist",
];

export default function DoctorsScreen({ route, navigation }) {
  const { doctors, currencySymbol } = useContext(AppContext);
  const initialSpeciality = route.params?.speciality || "All";

  const [selectedSpeciality, setSelectedSpeciality] = useState(initialSpeciality);
  const [search, setSearch] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  useEffect(() => {
    if (route.params?.speciality) {
      setSelectedSpeciality(route.params.speciality);
    }
  }, [route.params?.speciality]);

  useEffect(() => {
    let result = doctors;

    if (selectedSpeciality && selectedSpeciality !== "All") {
      result = result.filter(
        (doc) => doc.speciality.toLowerCase() === selectedSpeciality.toLowerCase()
      );
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (doc) =>
          doc.name.toLowerCase().includes(q) ||
          doc.speciality.toLowerCase().includes(q)
      );
    }

    setFilteredDoctors(result);
  }, [doctors, selectedSpeciality, search]);

  const renderDoctorItem = ({ item }) => (
    <TouchableOpacity
      style={styles.doctorCard}
      onPress={() => navigation.navigate("AppointmentDetail", { docId: item._id })}
    >
      <Image source={{ uri: item.image }} style={styles.doctorImg} />
      <View style={styles.doctorInfo}>
        <View style={styles.topRow}>
          <Text style={styles.doctorSpeciality}>{item.speciality}</Text>
          <View style={styles.availBadge}>
            <View
              style={[
                styles.availDot,
                { backgroundColor: item.available !== false ? "#10b981" : "#94a3b8" },
              ]}
            />
            <Text style={styles.availText}>
              {item.available !== false ? "Available" : "Busy"}
            </Text>
          </View>
        </View>
        <Text style={styles.doctorName}>{item.name}</Text>
        <Text style={styles.doctorExp}>{item.experience || "5+ Years Exp"}</Text>
        <View style={styles.bottomRow}>
          <Text style={styles.doctorFee}>
            {currencySymbol}
            {item.fees}
          </Text>
          <Text style={styles.bookBtnText}>Book Slot →</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#64748b" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search doctor or specialty..."
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch("")}>
            <Ionicons name="close-circle" size={18} color="#94a3b8" />
          </TouchableOpacity>
        )}
      </View>

      {/* Specialties Horizontal Pills */}
      <View style={{ height: 46 }}>
        <FlatList
          horizontal
          showsHorizontalScrollIndicator={false}
          data={SPECIALTIES}
          keyExtractor={(item) => item}
          contentContainerStyle={styles.pillsContainer}
          renderItem={({ item }) => {
            const isSelected = selectedSpeciality === item;
            return (
              <TouchableOpacity
                style={[styles.pill, isSelected && styles.pillSelected]}
                onPress={() => setSelectedSpeciality(item)}
              >
                <Text style={[styles.pillText, isSelected && styles.pillTextSelected]}>
                  {item}
                </Text>
              </TouchableOpacity>
            );
          }}
        />
      </View>

      {/* Doctors List */}
      <FlatList
        data={filteredDoctors}
        keyExtractor={(item) => item._id}
        renderItem={renderDoctorItem}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="medical" size={48} color="#cbd5e1" />
            <Text style={styles.emptyTitle}>No doctors found</Text>
            <Text style={styles.emptySubtitle}>Try adjusting your search or specialty</Text>
          </View>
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
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    marginHorizontal: 16,
    marginTop: 14,
    marginBottom: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#e2e8f0",
    height: 44,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#0f172a",
  },
  pillsContainer: {
    paddingHorizontal: 16,
    alignItems: "center",
  },
  pill: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    marginRight: 8,
  },
  pillSelected: {
    backgroundColor: "#4f46e5",
    borderColor: "#4f46e5",
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#475569",
  },
  pillTextSelected: {
    color: "#ffffff",
  },
  listContainer: {
    padding: 16,
    paddingTop: 8,
  },
  doctorCard: {
    flexDirection: "row",
    backgroundColor: "#ffffff",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#e2e8f0",
    padding: 10,
  },
  doctorImg: {
    width: 90,
    height: 90,
    borderRadius: 12,
    backgroundColor: "#f1f5f9",
  },
  doctorInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: "space-between",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  doctorSpeciality: {
    fontSize: 11,
    fontWeight: "700",
    color: "#4f46e5",
    textTransform: "uppercase",
  },
  availBadge: {
    flexDirection: "row",
    alignItems: "center",
  },
  availDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 4,
  },
  availText: {
    fontSize: 10,
    color: "#64748b",
  },
  doctorName: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0f172a",
  },
  doctorExp: {
    fontSize: 11,
    color: "#64748b",
  },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 4,
  },
  doctorFee: {
    fontSize: 14,
    fontWeight: "700",
    color: "#0f172a",
  },
  bookBtnText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4f46e5",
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
    marginTop: 12,
  },
  emptySubtitle: {
    fontSize: 12,
    color: "#64748b",
    marginTop: 4,
  },
});
