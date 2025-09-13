import { View, TouchableOpacity, Image } from "react-native";
import React from "react";
import { FontAwesome } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";

interface HeaderProps {
  onMenuPress: () => void; // function prop
}

const Header: React.FC<HeaderProps> = ({ onMenuPress }) => {
  return (
    <LinearGradient
      colors={["#2d0404ff", "#050404ff", "#2d0404ff"]} // dark charcoal → muted maroon
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        width: "100%",
        minHeight: 90,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        paddingHorizontal: 20,
        position: "absolute",
        top: 0,
        zIndex: 50,
        shadowColor: "#a83246",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 8,
        elevation: 8,
        paddingTop: 52,
        paddingBottom: 18,
        
      }}
    >
      {/* Left: Menu Button */}
      <TouchableOpacity
        onPress={onMenuPress}
        activeOpacity={0.75}
        style={{
          width: 44,
          height: 44,
          justifyContent: "center",
          alignItems: "center",
          borderRadius: 14,
          backgroundColor: "rgba(255, 255, 255, 0.06)",
          borderWidth: 1,
            borderColor: "rgba(255, 255, 255, 0.41)",
        }}
      >
        <FontAwesome name="bars" color="#f5f5f5" size={22} />
      </TouchableOpacity>

      {/* Right: Notifications + Profile */}
      <View style={{ flexDirection: "row", alignItems: "center", gap: 16 }}>
        <TouchableOpacity
          activeOpacity={0.75}
          style={{
            width: 44,
            height: 44,
            justifyContent: "center",
            alignItems: "center",
            borderRadius: 14,
            backgroundColor: "rgba(255, 255, 255, 0.06)",
            borderWidth: 1,
            borderColor: "rgba(255, 255, 255, 0.41)",
          }}
        >
          <FontAwesome name="bell" size={20} color="#f5f5f5" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => router.navigate("/profile")}
          activeOpacity={0.85}
          style={{
            width: 46,
            height: 46,
            borderRadius: 24,
            overflow: "hidden",
            borderWidth: 2,
            borderColor: "#a83246", // muted red accent
          }}
        >
          <Image
            source={require("@/assets/images/user.jpg")}
            style={{ width: "100%", height: "100%" }}
            resizeMode="cover"
          />
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
};

export default Header;
