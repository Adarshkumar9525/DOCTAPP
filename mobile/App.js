import React from "react";
import { StatusBar } from "expo-status-bar";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaProvider } from "react-native-safe-area-context";

import { AppContextProvider } from "./src/context/AppContext";
import HomeScreen from "./src/screens/HomeScreen";
import DoctorsScreen from "./src/screens/DoctorsScreen";
import SymptomCheckerScreen from "./src/screens/SymptomCheckerScreen";
import AppointmentsScreen from "./src/screens/AppointmentsScreen";
import ProfileScreen from "./src/screens/ProfileScreen";
import AppointmentDetailScreen from "./src/screens/AppointmentDetailScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigation
function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === "HomeTab") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "DoctorsTab") {
            iconName = focused ? "people" : "people-outline";
          } else if (route.name === "SymptomCheckerTab") {
            iconName = focused ? "sparkles" : "sparkles-outline";
          } else if (route.name === "AppointmentsTab") {
            iconName = focused ? "calendar" : "calendar-outline";
          } else if (route.name === "ProfileTab") {
            iconName = focused ? "person" : "person-outline";
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "#4f46e5",
        tabBarInactiveTintColor: "#64748b",
        tabBarStyle: {
          backgroundColor: "#ffffff",
          borderTopColor: "#e2e8f0",
          height: 60,
          paddingBottom: 8,
          paddingTop: 6,
        },
        headerStyle: {
          backgroundColor: "#ffffff",
        },
        headerTitleStyle: {
          fontWeight: "700",
          color: "#0f172a",
        },
        headerShadowVisible: false,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{ title: "Home", headerTitle: "DoctApp" }}
      />
      <Tab.Screen
        name="DoctorsTab"
        component={DoctorsScreen}
        options={{ title: "Doctors", headerTitle: "Find Doctors" }}
      />
      <Tab.Screen
        name="SymptomCheckerTab"
        component={SymptomCheckerScreen}
        options={{ title: "AI Triage", headerTitle: "AI Symptom Checker" }}
      />
      <Tab.Screen
        name="AppointmentsTab"
        component={AppointmentsScreen}
        options={{ title: "Bookings", headerTitle: "My Appointments" }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{ title: "Account", headerTitle: "My Profile" }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContextProvider>
        <NavigationContainer>
          <StatusBar style="dark" />
          <Stack.Navigator>
            <Stack.Screen
              name="MainTabs"
              component={BottomTabs}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="AppointmentDetail"
              component={AppointmentDetailScreen}
              options={{
                title: "Book Consultation",
                headerBackTitle: "Back",
                headerTintColor: "#4f46e5",
                headerTitleStyle: { fontWeight: "700", color: "#0f172a" },
              }}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </AppContextProvider>
    </SafeAreaProvider>
  );
}
