import express from "express";
import { postLocation, fetchLocation } from "../controller/locationController.js";

const locationRouter = express.Router();

// Add or update a user's location
locationRouter.post("/update", postLocation);

// Fetch a user's location by Aadhaar
locationRouter.post("/fetch", fetchLocation);

export default locationRouter;
