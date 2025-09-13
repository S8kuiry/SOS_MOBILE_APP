import { View, Text, Pressable, Alert, StyleSheet } from "react-native";
import React, { useState, useEffect, useRef } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import MapView, { Marker, MapPressEvent, Region } from "react-native-maps";
import * as Location from "expo-location";
import * as TaskManager from "expo-task-manager";
import { FontAwesome } from "@expo/vector-icons";
import { LOCATION_TASK_NAME } from "../backgroundTasks";

// Default fallback region → India center
const INDIA_REGION: Region = {
  latitude: 22.9734,
  longitude: 78.6569,
  latitudeDelta: 20,
  longitudeDelta: 20,
};

// Fallback if GPS fails → Adamas University, Barasat
const FALLBACK_LOCATION = {
  latitude: 22.7102,
  longitude: 88.465,
};

const Home: React.FC = () => {
  const [sidebarVisible, setSidebarVisible] = useState(false);
  const [coords, setCoords] = useState<{ latitude: number; longitude: number } | null>(null);
  const [address, setAddress] = useState<string>("Fetching location...");
  const mapRef = useRef<MapView | null>(null);

  const router = useRouter();
  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

  /** 🚨 Start background tracking */
  const startBackgroundTracking = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        Alert.alert("Permission denied", "Foreground location required");
        return;
      }

      const bgStatus = await Location.requestBackgroundPermissionsAsync();
      if (bgStatus.status !== "granted") {
        Alert.alert("Permission denied", "Background location required");
        return;
      }

      const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
      if (!isRegistered) {
        await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
          accuracy: Location.Accuracy.Highest,
          timeInterval: 5000,
          distanceInterval: 5,
          showsBackgroundLocationIndicator: true, // iOS
          foregroundService: {
            notificationTitle: "SOS Active",
            notificationBody: "Tracking your location...",
          },
        });
      }

      Alert.alert("🚨 SOS Activated", "We are tracking your location in background!");
    } catch (err) {
      console.error("Start background tracking error:", err);
      Alert.alert("Error", "Failed to start SOS tracking");
    }
  };

  /** 📍 Get current location */
  const getCurrentLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== "granted") {
        setAddress("Permission denied");
        setCoords(FALLBACK_LOCATION);
        updateAddress(FALLBACK_LOCATION);
        return;
      }

      const loc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Highest,
      });

      const currentCoords = {
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      };

      setCoords(currentCoords);
      updateAddress(currentCoords);

      mapRef.current?.animateToRegion(
        {
          ...currentCoords,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        },
        1000
      );
    } catch (err) {
      console.log("GPS error:", err);
      setCoords(FALLBACK_LOCATION);
      updateAddress(FALLBACK_LOCATION);
    }
  };

  /** 🏠 Reverse geocoding */
  const updateAddress = async (coordsData: { latitude: number; longitude: number }) => {
    try {
      const geocode = await Location.reverseGeocodeAsync(coordsData);
      if (geocode.length > 0) {
        const place = geocode[0];
        const formatted = `${place.name || ""} ${place.street || ""}, ${place.city || ""}, ${
          place.region || ""
        }, ${place.country || ""}`.trim();
        setAddress(formatted || `Lat: ${coordsData.latitude}, Lng: ${coordsData.longitude}`);
      } else {
        setAddress(`Lat: ${coordsData.latitude}, Lng: ${coordsData.longitude}`);
      }
    } catch (err) {
      console.log("Geocode error:", err);
      setAddress(`Lat: ${coordsData.latitude}, Lng: ${coordsData.longitude}`);
    }
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  /** 👆 Map press handler */
  const handleMapPress = (event: MapPressEvent) => {
    const tappedCoords = event.nativeEvent.coordinate;
    setCoords(tappedCoords);
    updateAddress(tappedCoords);
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#FDFDFE" }}>
      <Header onMenuPress={toggleSidebar} />
      <Sidebar visible={sidebarVisible} />

      {/* 🌍 Map */}
      <MapView
        ref={mapRef}
        style={{ flex: 1 }}
        initialRegion={INDIA_REGION}
        showsUserLocation={true}
        onPress={handleMapPress}
      >
        {coords && (
          <Marker
            coordinate={coords}
            title="📍 Your Location"
            description={address}
            pinColor="#6A5ACD"
          />
        )}
      </MapView>

      {/* 🆘 Bottom Card */}
      <View style={styles.bottomCard}>
        <Text style={styles.title}>You’re Safe, Stay Strong !!</Text>

        <View style={styles.addressRow}>
          <FontAwesome name="map-marker" size={20} color="#d21827ff" style={{ marginRight: 6 }} />
          <Text style={styles.addressText}>{address}</Text>
        </View>

        <Pressable
          onPress={startBackgroundTracking}
          style={({ pressed }) => [
            { transform: [{ scale: pressed ? 0.97 : 1 }], opacity: pressed ? 0.9 : 1 },
          ]}
        >
          <LinearGradient
            colors={["#311eb2ff", "#c71542ff"]}
            start={[0, 0]}
            end={[1, 1]}
            style={styles.sosButton}
          >
            <FontAwesome
              name="exclamation-circle"
              size={24}
              color="white"
              style={{ marginRight: 10 }}
            />
            <Text style={styles.sosText}>Send SOS</Text>
          </LinearGradient>
        </Pressable>
      </View>

      {/* 🎯 Floating Recenter Button */}
      <Pressable
        onPress={getCurrentLocation}
        style={({ pressed }) => [
          styles.recenterBtn,
          { transform: [{ scale: pressed ? 0.95 : 1 }], opacity: pressed ? 0.85 : 1 },
        ]}
      >
        <LinearGradient colors={["#ffffff", "#f0f0f5"]} style={styles.recenterInner}>
          <FontAwesome name="crosshairs" size={20} color="#444" />
        </LinearGradient>
      </Pressable>
    </View>
  );
};

export default Home;

const styles = StyleSheet.create({
  bottomCard: {
    position: "absolute",
    bottom: 0,
    backgroundColor: "#242323ff",
    borderTopLeftRadius: 40,
    borderTopRightRadius: 40,
    paddingTop: 25,
    paddingHorizontal: 22,
    paddingBottom: 70,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 6,
    width: "100%",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#f6f2f8ff",
    textAlign: "center",
    marginBottom: 18,
  },
  addressRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
    paddingHorizontal: 15,
  },
  addressText: {
    fontSize: 15,
    fontWeight: "500",
    color: "#faf5f5ff",
    textAlign: "center",
    flexShrink: 1,
  },
  sosButton: {
    flexDirection: "row",
    paddingVertical: 16,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#e7176a9a",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  sosText: {
    color: "white",
    fontWeight: "700",
    fontSize: 18,
  },
  recenterBtn: {
    position: "absolute",
    bottom: 310,
    right: 20,
    zIndex: 20,
  },
  recenterInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 0.5,
    borderColor: "rgba(169, 162, 162, 0.5)",
  },
});
