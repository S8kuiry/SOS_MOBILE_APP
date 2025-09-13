// app/signup.tsx
import {
  View,
  Text,
  ImageBackground,
  KeyboardAvoidingView,
  TouchableOpacity,
  Pressable,
  TextInput,
  Alert,
  Platform,
  StyleSheet,
} from "react-native";
import React, { useState } from "react";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { API_URL } from "../cofig"; // ✅ centralized config

const Signup = () => {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [phone, setPhone] = useState("");
  const [adhaar, setAdhaar] = useState("");
  const router = useRouter();

  const getBackendUrl = () => `${API_URL}/user/signup`;

  const handleSignup = async () => {
    if (!fname || !lname || !phone || !adhaar) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const payload = {
        first_name: fname,
        last_name: lname,
        phone_number: Number(phone),
        aadhar_number: Number(adhaar),
      };

      console.log("📤 Sending signup payload:", payload);

      const response = await fetch(getBackendUrl(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        Alert.alert("Success", "Profile created! Please login.");
        router.push("/login");
      } else {
        console.log("❌ Server error:", data.message);
        Alert.alert("Error", data.message || "Failed to create profile");
      }
    } catch (error) {
      console.log("❌ Error posting profile:", error);
      Alert.alert(
        "Error",
        "Cannot reach server. Make sure your device/emulator is on the same network."
      );
    }
  };

  return (
    <ImageBackground
      source={require("@/assets/images/map_bg.jpg")}
      style={{ flex: 1, justifyContent: "center" }}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.8)", "rgba(30,0,40,0.6)"]}
        style={{ ...StyleSheet.absoluteFillObject }}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1, justifyContent: "center", paddingHorizontal: 25 }}
      >
        {/* Card */}
        <View
          style={{
            backgroundColor: "rgba(25, 25, 35, 0.95)",
            borderRadius: 10,
            padding: 30,
             shadowColor: "#FF0040",
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.3,
              shadowRadius: 12,
              elevation: 12,
              borderWidth: 1,
              borderColor: "rgba(255, 75, 120, 0.4)",
          }}
        >
          <Text
            style={{
              fontSize: 28,
              fontWeight: "800",
                color: "#FF416C",
              textAlign: "center",
              marginBottom: 25,
              letterSpacing: 1,
            }}
          >
            Create Account
          </Text>

          {/* First Name */}
          <TextInput
            placeholder="First Name"
            placeholderTextColor="#aaa"
            value={fname}
            onChangeText={setFname}
            style={styles.input}
          />

          {/* Last Name */}
          <TextInput
            placeholder="Last Name"
            placeholderTextColor="#aaa"
            value={lname}
            onChangeText={setLname}
            style={styles.input}
          />

          {/* Phone */}
          <TextInput
            placeholder="Phone Number"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
          />

          {/* Aadhaar */}
          <TextInput
            placeholder="Aadhaar Number"
            placeholderTextColor="#aaa"
            keyboardType="numeric"
            value={adhaar}
            onChangeText={setAdhaar}
            style={styles.input}
          />

          {/* Sign Up Button */}
          <Pressable
            onPress={handleSignup}
            style={({ pressed }) => [
              { transform: [{ scale: pressed ? 0.97 : 1 }], opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <LinearGradient
                colors={["#FF0040", "#6A0DAD"]}
              start={[0, 0]}
              end={[1, 1]}
              style={{
                paddingVertical: 14,
                borderRadius: 4,
                alignItems: "center",
                justifyContent: "center",
                elevation: 6,
              }}
            >
              <Text style={{ color: "white", fontWeight: "700", fontSize: 16 }}>
                Sign Up
              </Text>
            </LinearGradient>
          </Pressable>

          {/* Link to Login */}
          <View
            style={{
              marginTop: 20,
              flexDirection: "row",
              justifyContent: "center",
            }}
          >
            <Text style={{ color: "#ccc", fontSize: 14 }}>
              Already have an account?{" "}
            </Text>
            <TouchableOpacity onPress={() => router.push("/login")}>
              <Text style={{ color: "#FF4B2B", fontWeight: "700", fontSize: 14 }}>
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </ImageBackground>
  );
};

const styles = {
  input: {
    borderWidth: 1.5,
                borderColor: "rgba(255,75,120,0.6)",
    borderRadius: 5,
    paddingHorizontal: 15,
    paddingVertical: 14,
    marginBottom: 15,
                backgroundColor: "rgba(255,255,255,0.05)",
    color: "white",
    fontSize: 15,
  },
};

export default Signup;
