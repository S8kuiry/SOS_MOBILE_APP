// config.js
import { Platform } from "react-native";

// ⚡ Replace this with your PC's LAN IP (run ipconfig/ifconfig to find it)
// Example: 192.168.1.101
const LOCAL_PC_IP = "192.168.52.228";  
const PORT = 3000;

// Optional: ngrok or tunnel URL for testing anywhere
const NGROK_URL = ""; // e.g., "https://abcd1234.ngrok.io"

export const API_URL = NGROK_URL
  ? `${NGROK_URL}/api`
  : Platform.OS === "android"
  ? `http://10.0.2.2:${PORT}/api` // Android emulator
  : `http://${LOCAL_PC_IP}:${PORT}/api`; // iOS sim or real device
