import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDb from "./config/db.js";
import userRouter from "./router/userRouter.js";
import locationRouter from "./router/locationRouter.js";

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // ✅ parse JSON bodies
app.use("/uploads", express.static("uploads"));
app.use(express.urlencoded({ extended: true })); // for form-data (text fields)


// Connect to MongoDB
connectDb();

// API routes
app.use("/api/user", userRouter);
app.use("/api/location",locationRouter)


// Root route
app.get("/", (req, res) => {
  res.send("Hello SIH 4");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on PORT ${PORT}`));
