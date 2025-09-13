// backgroundTasks.js
import * as TaskManager from "expo-task-manager";
import * as Location from "expo-location";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios from "axios";
import { Platform } from "react-native";
import { API_URL } from "./cofig"; // ✅ fixed path

// Task name constant
export const LOCATION_TASK_NAME = "SOS_BACKGROUND_LOCATION";

/**a
 * Helper: Get backend endpoint
 */
const getBackendUrl = () => {
  return `${API_URL}/location/update`;
};

/**
 * Stop background location tracking safely
 */
export const stopBackgroundTracking = async () => {
  const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
  if (isRegistered) {
    await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
    console.log("✅ Background tracking stopped");
  } else {
    console.log("ℹ️ No background task to stop");
  }
};

/**
 * Background task to send location to server continuously
 */
TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
  if (error) {
    console.error("❌ Background location task error:", error);
    return;
  }

  if (!data?.locations || data.locations.length === 0) return;

  const latest = data.locations[data.locations.length - 1];
  const { latitude, longitude, altitude } = latest.coords;

  try {
    // Get current logged-in user
    const userStr = await AsyncStorage.getItem("user");
    if (!userStr) {
      console.warn("⚠️ No user found in AsyncStorage, cannot send location");
      return;
    }

    const user = JSON.parse(userStr);
    if (!user.aadhar_number) {
      console.warn("⚠️ User has no Aadhaar number, cannot send location");
      return;
    }

    // Send location to backend
    await axios.post(getBackendUrl(), {
      user_aadhar: user.aadhar_number,
      latitude,
      longitude,
      altitude: altitude || 0,
    });

    console.log("📡 Location sent:", { latitude, longitude, altitude });
  } catch (err) {
    console.error("❌ Failed to send location:", err.message);
  }
});

/**
 * Start foreground + background location tracking
 */
export const startBackgroundTracking = async () => {
  const foregroundStatus = await Location.requestForegroundPermissionsAsync();
  const backgroundStatus = await Location.requestBackgroundPermissionsAsync();

  if (foregroundStatus.status !== "granted" || backgroundStatus.status !== "granted") {
    console.warn("⚠️ Location permissions not granted!");
    return false;
  }

  const isRegistered = await TaskManager.isTaskRegisteredAsync(LOCATION_TASK_NAME);
  if (!isRegistered) {
    await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
      accuracy: Location.Accuracy.Highest,
      distanceInterval: 5, // meters
      timeInterval: 5000, // ms
      showsBackgroundLocationIndicator: true,
      foregroundService: {
        notificationTitle: "🚨 SOS Active",
        notificationBody: "Sending your location continuously",
      },
    });
    console.log("✅ Background tracking started");
  } else {
    console.log("ℹ️ Background tracking already running");
  }

  return true;
};
