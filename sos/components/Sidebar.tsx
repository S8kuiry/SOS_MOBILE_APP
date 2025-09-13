import { View, Text, TouchableOpacity } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';

import React from "react";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons, MaterialIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const Sidebar = ({ visible }: { visible: boolean }) => {
  if (!visible) return null;
  const router = useRouter()

  return (
    <LinearGradient
      colors={["#171718ff", "#1c1b1bff"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: 260,
        paddingTop: 120, // space below header
        paddingHorizontal: 20,
        zIndex: 9,
        shadowColor: "#000",
        shadowOffset: { width: 2, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 8,
        
      }}
    >
      {/* Profile */}
      <TouchableOpacity
      onPress={()=>router.navigate('/profile')}
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 14,
          borderBottomWidth: 0.3,
          borderBottomColor: "rgba(255,255,255,0.3)",
        }}
      >
        <Ionicons name="person-circle-outline" size={24} color="#fff" />
        <Text style={{ marginLeft: 15, color: "#fff", fontSize: 18 }}>
          Profile
        </Text>
      </TouchableOpacity>

      {/* Disaster Type */}
      <TouchableOpacity
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 14,
          borderBottomWidth: 0.3,
          borderBottomColor: "rgba(255,255,255,0.3)",
        }}
      >
        <MaterialIcons name="report-problem" size={24} color="#fff" />
        <Text style={{ marginLeft: 15, color: "#fff", fontSize: 18 }}>
          Disaster Type
        </Text>
      </TouchableOpacity>

      {/* Logout */}
      <TouchableOpacity
      onPress={async () => {
  try {
    await AsyncStorage.removeItem('user'); // Clear logged-in user
    router.push('/'); // Navigate to login/home
  } catch (error) {
    console.error("Error logging out:", error);
  }
}}
        style={{
          flexDirection: "row",
          alignItems: "center",
          paddingVertical: 14,
        }}
      >
        <Ionicons name="log-out-outline" size={24} color="#fff" />
        <Text style={{ marginLeft: 15, color: "#fff", fontSize: 18 }}>
          Logout
        </Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default Sidebar;
