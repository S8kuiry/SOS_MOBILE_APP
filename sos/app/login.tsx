// app/login.tsx
import React, { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ImageBackground,
  TouchableOpacity,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { API_URL } from "../cofig"; // ✅ centralized URL

export default function Login() {
  const router = useRouter();
  const [phone, setPhone] = useState("");
  const [adhaar, setAdhaar] = useState("");

  const handleLogin = async () => {
    if (!phone || !adhaar) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    try {
      const payload = {
        phone_number: Number(phone),
        aadhar_number: Number(adhaar),
      };

      console.log("📤 Sending payload:", payload);

      const response = await fetch(`${API_URL}/user/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log("📥 Server response:", data);

      const user = data?.data || data;

      if (response.ok && user) {
        await AsyncStorage.setItem("user", JSON.stringify(user));
        Alert.alert("Success", `Welcome ${user.first_name} ${user.last_name}`);
        router.push("/home");
      } else {
        Alert.alert("Error", data.message || "User not found");
      }
    } catch (error) {
      console.error("❌ Error posting profile:", error);
      Alert.alert(
        "Error",
        "Cannot reach server. Make sure your phone & PC are on the same WiFi or use ngrok."
      );
    }
  };

  return (
    <ImageBackground
      source={require("@/assets/images/map_bg.jpg")}
      style={{ flex: 1 }}
      resizeMode="cover"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.8)", "rgba(30,0,40,0.6)"]}
        style={{ flex: 1, justifyContent: "center" }}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={{ flex: 1, justifyContent: "center", paddingHorizontal: 25 }}
        >
          {/* Glassy Card */}
          <View
            style={{
              backgroundColor: "rgba(20, 20, 30, 0.85)",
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
                fontSize: 30,
                fontWeight: "900",
                color: "#FF416C",
                textAlign: "center",
                marginBottom: 25,
                letterSpacing: 1,
              }}
            >
              Welcome Back
            </Text>

            {/* Phone Input */}
            <TextInput
              placeholder="📱 Phone Number"
              placeholderTextColor="#aaa"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={setPhone}
              style={{
                borderWidth: 1.5,
                borderColor: "rgba(255,75,120,0.6)",
                borderRadius: 5,
                paddingHorizontal: 15,
                paddingVertical: 14,
                marginBottom: 18,
                color: "white",
                backgroundColor: "rgba(255,255,255,0.05)",
              }}
            />

            {/* Aadhaar Input */}
            <TextInput
              placeholder="🆔 Aadhaar Number"
              placeholderTextColor="#aaa"
              keyboardType="numeric"
              value={adhaar}
              onChangeText={setAdhaar}
              secureTextEntry
              style={{
                borderWidth: 1.5,
                borderColor: "rgba(255,75,120,0.6)",
                borderRadius: 5,
                paddingHorizontal: 15,
                paddingVertical: 14,
                marginBottom: 25,
                color: "white",
                backgroundColor: "rgba(255,255,255,0.05)",
              }}
            />

            {/* Login Button */}
            <Pressable
              onPress={handleLogin}
              style={({ pressed }) => [
                {
                  transform: [{ scale: pressed ? 0.97 : 1 }],
                  opacity: pressed ? 0.9 : 1,
                },
              ]}
            >
              <LinearGradient
                colors={["#FF0040", "#6A0DAD"]}
                start={[0, 0]}
                end={[1, 1]}
                style={{
                  paddingVertical: 16,
                  borderRadius: 4,
                  alignItems: "center",
                  justifyContent: "center",
                  shadowColor: "#FF0040",
                  shadowOffset: { width: 0, height: 5 },
                  shadowOpacity: 0.4,
                  shadowRadius: 10,
                  elevation: 8,
                }}
              >
                <Text
                  style={{
                    color: "white",
                    fontWeight: "800",
                    fontSize: 18,
                    letterSpacing: 1,
                  }}
                >
                  Login
                </Text>
              </LinearGradient>
            </Pressable>

            {/* Sign Up Link */}
            <View
              style={{
                marginTop: 25,
                flexDirection: "row",
                justifyContent: "center",
              }}
            >
              <Text style={{ color: "#bbb", fontSize: 14 }}>
                Don’t have an account?{" "}
              </Text>
              <TouchableOpacity onPress={() => router.navigate("/signup")}>
                <Text
                  style={{
                    color: "#FF416C",
                    fontWeight: "700",
                    fontSize: 14,
                  }}
                >
                  Sign Up
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}
