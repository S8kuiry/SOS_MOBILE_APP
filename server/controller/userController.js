import User from "../schemas/user.js";

// ------------------- SIGN UP -------------------
export const signUp = async (req, res) => {
  try {
    const { first_name, last_name, phone_number, aadhar_number } = req.body;

    // Basic validation
    if (!first_name || !last_name || !phone_number || !aadhar_number) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ aadhar_number: Number(aadhar_number) });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User with this Aadhaar number already exists",
      });
    }

    // Create new user
    const newUser = await User.create({
      first_name,
      last_name,
      phone_number: Number(phone_number),
      aadhar_number: Number(aadhar_number),
    });

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: newUser,
    });
  } catch (error) {
    console.error("Error in signUp:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ------------------- LOGIN -------------------
export const login = async (req, res) => {
  try {
    const { phone_number, aadhar_number } = req.body;

    if (!phone_number || !aadhar_number) {
      return res.status(400).json({
        success: false,
        message: "Phone number and Aadhaar number are required",
      });
    }

    const user = await User.findOne({ phone_number: Number(phone_number), aadhar_number: Number(aadhar_number) });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (error) {
    console.error("Error in login:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ------------------- FETCH USER -------------------
export const fetchUser = async (req, res) => {
  try {
    const { aadhar_number } = req.body;

    if (!aadhar_number) {
      return res.status(400).json({
        success: false,
        message: "Aadhaar number is required",
      });
    }

    const user = await User.findOne({ aadhar_number: Number(aadhar_number) });
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User fetched successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error in fetchUser:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
