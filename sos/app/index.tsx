// app/index.tsx
import React from "react";
import {
  ImageBackground,
  Text,
  Pressable,
  View,
  Dimensions,
  Platform,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { FontAwesome } from "@expo/vector-icons";
import { StatusBar } from "expo-status-bar";

const { width } = Dimensions.get("window");

export default function Index() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require("@/assets/images/map_bg.jpg")}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      resizeMode="cover"
    >
      <StatusBar style="light" />

      {/* Overlay Gradient for better contrast */}
      <LinearGradient
        colors={["rgba(0,0,0,0.6)", "rgba(0,0,0,0.1)"]}
        style={{
          ...StyleSheet.absoluteFillObject,
        }}
      />

      {/* Title Section */}
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 20,
        }}
      >
        <Text
          style={{
            fontSize: 36,
            fontWeight: "900",
            color: "#fff",
            textAlign: "center",
            letterSpacing: 1,
          }}
        >
          Welcome to{" "}
          <Text style={{ color: "#FF4B2B" }}>
            SOS
          </Text>
        </Text>
        <Text
          style={{
            fontSize: 16,
            color: "#f0f0f0",
            textAlign: "center",
            marginTop: 10,
            maxWidth: "85%",
            lineHeight: 22,
          }}
        >
          Stay safe anywhere, anytime. Send help instantly when you need it most.
        </Text>
      </View>

      {/* Bottom Card */}
      <View
        style={{
          width: "100%",
          backgroundColor: "white",
          borderTopLeftRadius: 40,
          borderTopRightRadius: 40,
          paddingTop: 30,
          paddingHorizontal: 25,
          paddingBottom: Platform.OS === "ios" ? 50 : 30,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: -3 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 10,
        }}
      >
        <Text
          style={{
            fontSize: 20,
            fontWeight: "700",
            color: "#171619ff",
            textAlign: "center",
            marginBottom: 25,
          }}
        >
          Get Started
        </Text>

        {/* Buttons */}
        <View
          style={{
            flexDirection: "row",
            justifyContent: "space-between",
            gap: 15,
            paddingBottom:60
          }}
        >
          {/* Login Button */}
          <Pressable
            onPress={() => router.navigate("/login")}
            style={({ pressed }) => [
              {
                flex: 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <LinearGradient
              colors={["#6A0DAD", "#8A2BE2"]}
              start={[0, 0]}
              end={[1, 1]}
              style={{
                paddingVertical: 10,
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#6A0DAD",
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
                elevation: 5,
              }}
            >
              <FontAwesome name="sign-in" size={20} color="#fff" />
              <Text
                style={{
                  color: "white",
                  fontWeight: "700",
                  fontSize: 16,
                  marginTop: 6,
                }}
              >
                Login
              </Text>
            </LinearGradient>
          </Pressable>

          {/* Sign Up Button */}
          <Pressable
            onPress={() => router.navigate("/signup")}
            style={({ pressed }) => [
              {
                flex: 1,
                transform: [{ scale: pressed ? 0.95 : 1 }],
                opacity: pressed ? 0.9 : 1,
              },
            ]}
          >
            <LinearGradient
              colors={["#FF416C", "#FF4B2B"]}
              start={[0, 0]}
              end={[1, 1]}
              style={{
                paddingVertical: 10,
                borderRadius: 8,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#FF416C",
                shadowOffset: { width: 0, height: 3 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
                elevation: 5,
                
              }}
            >
              <FontAwesome name="user-plus" size={20} color="#fff" />
              <Text
                style={{
                  color: "white",
                  fontWeight: "700",
                  fontSize: 16,
                  marginTop: 6,
                }}
              >
                Sign Up
              </Text>
            </LinearGradient>
          </Pressable>
        </View>
      </View>
    </ImageBackground>
  );
}

import { StyleSheet } from "react-native";
