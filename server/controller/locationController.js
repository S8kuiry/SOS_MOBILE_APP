import Location from "../schemas/location.js";

// Add or update location
export const postLocation = async (req, res) => {
  try {
    const { user_aadhar, latitude = 0, longitude = 0, altitude = 0 } = req.body;

    if (!user_aadhar) {
      return res.status(400).json({
        success: false,
        message: "user_aadhar is required",
      });
    }

    let location = await Location.findOne({ user_aadhar });

    if (location) {
      // Update existing location
      location.latitude = latitude;
      location.longitude = longitude;
      location.altitude = altitude;
      await location.save();
    } else {
      // Create new location
      location = await Location.create({
        user_aadhar,
        latitude,
        longitude,
        altitude,
      });
    }

    return res.status(200).json({
      success: true,
      message: "Location saved successfully",
      data: location,
    });
  } catch (error) {
    console.error("Error in postLocation:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Fetch location by user_aadhar
export const fetchLocation = async (req, res) => {
  try {
    const { user_aadhar } = req.body;

    if (!user_aadhar) {
      return res.status(400).json({
        success: false,
        message: "user_aadhar is required",
      });
    }

    const location = await Location.findOne({ user_aadhar });

    if (!location) {
      return res.status(404).json({
        success: false,
        message: "Location not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Location fetched successfully",
      data: location,
    });
  } catch (error) {
    console.error("Error in fetchLocation:", error);
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
