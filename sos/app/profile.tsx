import {
  View,
  Text,
  ImageBackground,
  Image,
  TouchableOpacity,
  Alert,
  TextInput,
  ScrollView,
  Pressable,
} from "react-native";
import React, { useEffect, useState } from "react";
import * as ImagePicker from "expo-image-picker";
import { FontAwesome } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";

const Profile = () => {
  const [userImage, setUserImage] = useState<string | null>(null);
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [phone, setPhone] = useState("");
  const [adhaar, setAdhaar] = useState("");
  const [adhaarImg, setAdhaarImg] = useState<string | null>(null);
  const router = useRouter();

  // ---- Pick Profile Image ----
  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      setUserImage(result.assets[0].uri);
    }
  };

  // ---- Pick Aadhaar Image ----
  const pickAdhaarImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Permission required", "Please allow access to your photos.");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled) {
      setAdhaarImg(result.assets[0].uri);
    }
  };

  // ---- Submit Profile ----
 // ---- Submit Profile ----
const submitProfile = async () => {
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

   const response = await fetch("http://10.1.26.128:3000/api/user/register", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(payload),
});

    const data = await response.json();

    if (response.ok && data.success) {
      Alert.alert("Success", "Profile created successfully");
      router.push("/home");
    } else {
      Alert.alert("Error", data.message || "Failed to create profile");
      console.log(data.message);
    }
  } catch (error) {
    console.log("Error posting profile:", error);
    Alert.alert("Error", "Something went wrong");
  }
};


useEffect(()=>{
  const loadUser = async () => {
    try {
      const userString = await AsyncStorage.getItem("user");
      console.log("Raw user string:", userString);

      if (userString) {
        const parsed = JSON.parse(userString);

        // handle both cases: stored raw object OR wrapped in .data
        const user = parsed.data || parsed;

        setAdhaar(String(user.aadhar_number || ""));
        setPhone(String(user.phone_number || ""));
        setFname(user.first_name || "");
        setLname(user.last_name || "");
      } else {
        console.log("No user found in storage");
      }
    } catch (err) {
      console.error("Error reading user from storage:", err);
    }
  };

  loadUser();

  
})


  return (
    <ImageBackground
      source={require("@/assets/images/map_bg.jpg")}
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      resizeMode="cover"
    >
    
      



      <View
        style={{
          width: "92%",
          height: "90%",
          borderRadius: 20,
          backgroundColor: "rgba(255,255,255,1)",
          padding: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.1,
          shadowRadius: 8,
          elevation: 6,
        }}
      >


          <TouchableOpacity onPress={()=>router.push('/home')} 
        style={{
          position:'absolute',
          top:10 ,
          left:20
        }}>
        
        <FontAwesome name='arrow-circle-left' size={28} ></FontAwesome>
      </TouchableOpacity>




        {/* ---- Header (Profile Image + Name) ---- */}
        <View style={{ alignItems: "center", marginTop: 10, marginBottom: 30 }}>
          <LinearGradient
            colors={["#6A0DAD", "#e22b2bff"]}
            start={[0, 0]}
            end={[1, 1]}
            style={{
              width: 96,
              height: 96,
              borderRadius: 48,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Image
              source={userImage ? { uri: userImage } : require("@/assets/images/user.jpg")}
              style={{
                width: 90,
                height: 90,
                borderRadius: 45,
                backgroundColor: "white",
              }}
            />

            <TouchableOpacity
              onPress={pickImage}
              style={{
                position: "absolute",
                bottom: 0,
                right: 0,
                backgroundColor: "#6A0DAD",
                borderRadius: 20,
                padding: 6,
                borderWidth: 2,
                borderColor: "white",
              }}
            >
              <FontAwesome name="camera" size={16} color="white" />
            </TouchableOpacity>
          </LinearGradient>

          <Text style={{ marginTop: 12, fontSize: 20, fontWeight: "700", color: "#2d2d2d" }}>
            {fname || lname ? `${fname} ${lname}` : "Your Name"}
          </Text>
        </View>

        {/* ---- Form ---- */}
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* First Name */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, color: "#6A0DAD", marginBottom: 6 }}>First Name</Text>
            <TextInput
              placeholder="Enter first name"
              value={fname}
              onChangeText={setFname}
              style={{
                borderWidth: 1.5,
                borderColor: "#ccc",
                borderRadius: 6,
                paddingHorizontal: 15,
                paddingVertical: 12,
                backgroundColor: "#fff",
              }}
            />
          </View>

          {/* Last Name */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, color: "#6A0DAD", marginBottom: 6 }}>Last Name</Text>
            <TextInput
              placeholder="Enter last name"
              value={lname}
              onChangeText={setLname}
              style={{
                borderWidth: 1.5,
                borderColor: "#ccc",
                borderRadius: 6,
                paddingHorizontal: 15,
                paddingVertical: 12,
                backgroundColor: "#fff",
              }}
            />
          </View>

          {/* Phone Number */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, color: "#6A0DAD", marginBottom: 6 }}>Phone Number</Text>
            <TextInput
              placeholder="Enter Phone number"
              value={phone}
              onChangeText={setPhone}
              keyboardType="numeric"
              style={{
                borderWidth: 1.5,
                borderColor: "#ccc",
                borderRadius: 6,
                paddingHorizontal: 15,
                paddingVertical: 12,
                backgroundColor: "#fff",
              }}
            />
          </View>

          {/* Aadhaar Number */}
          <View style={{ marginBottom: 20 }}>
            <Text style={{ fontSize: 14, color: "#6A0DAD", marginBottom: 6 }}>Aadhaar Number</Text>
            <TextInput
              placeholder="Enter Aadhaar number"
              value={adhaar}
              onChangeText={setAdhaar}
              keyboardType="numeric"
              style={{
                borderWidth: 1.5,
                borderColor: "#ccc",
                borderRadius: 6,
                paddingHorizontal: 15,
                paddingVertical: 12,
                backgroundColor: "#fff",
              }}
            />
          </View>

          {/* Aadhaar Image Preview */}
          {adhaarImg && (
            <Image
              style={{ width: "100%", height: 160, borderRadius: 12, marginBottom: 20 }}
              source={{ uri: adhaarImg }}
              resizeMode="cover"
            />
          )}

          {/* Aadhaar Upload */}
          <TouchableOpacity
            style={{
              borderWidth: 2,
              borderColor: "#6a0dadcb",
              borderRadius: 12,
              padding: 15,
              marginBottom: 20,
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "rgba(106, 13, 173, 0.05)",
            }}
            onPress={pickAdhaarImage}
          >
            <FontAwesome name="upload" size={20} color="#6A0DAD" />
            <Text style={{ fontSize: 15, fontWeight: "600", marginTop: 8 }}>
              {adhaarImg ? "Change Aadhaar Image" : "Upload Aadhaar"}
            </Text>
          </TouchableOpacity>

          {/* Submit Button */}
          <Pressable
            onPress={submitProfile}
            style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.97 : 1 }], opacity: pressed ? 0.9 : 1 }]}
          >
            <LinearGradient
              colors={["#6A0DAD", "#e22bb1ff"]}
              start={[0, 0]}
              end={[1, 1]}
              style={{
                paddingVertical: 15,
                borderRadius: 6,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#6A0DAD",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
                elevation: 5,
              }}
            >
              <Text style={{ color: "white", fontWeight: "700", fontSize: 16, letterSpacing: 0.5 }}>
                Create Profile
              </Text>
            </LinearGradient>
          </Pressable>
        </ScrollView>
      </View>
    </ImageBackground>
  );
};

export default Profile;
