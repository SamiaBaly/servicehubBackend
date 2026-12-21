
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./src/config/db");

require("./src/models/User");
require("./src/models/Service");

const {
  protect,
  authorizeRoles,
} = require("./src/middleware/authMiddleware");

const authRoutes = require("./src/routes/authRoutes");
const customerDashboardRoutes = require("./src/routes/customerDashboardRoutes");
const bookingRoutes = require("./src/routes/bookingRoutes");
const serviceRoutes = require("./src/routes/serviceRoutes");
const savedServiceRoutes = require("./src/routes/savedServiceRoutes");
const customerProfileRoutes = require("./src/routes/customerProfileRoutes");
const supportRoutes = require("./src/routes/supportRoutes");
const reviewRoutes = require("./src/routes/reviewRoutes");

const providerDashboardRoutes = require("./src/routes/providerDashboardRoutes");
const providerServiceRoutes = require("./src/routes/providerServiceRoutes");
const providerBookingRoutes = require("./src/routes/providerBookingRoutes");
const providerProfileRoutes = require("./src/routes/providerProfileRoutes");
const providerSettingsRoutes = require("./src/routes/providerSettingsRoutes");

const adminDashboardRoutes = require("./src/routes/adminDashboardRoutes");
const adminUserRoutes = require("./src/routes/adminUserRoutes");
const adminProviderRoutes = require("./src/routes/adminProviderRoutes");
const adminServiceRoutes = require("./src/routes/adminServiceRoutes");
const adminBookingRoutes = require("./src/routes/adminBookingRoutes");
const adminSupportRoutes = require("./src/routes/adminSupportRoutes");
const adminSettingsRoutes = require("./src/routes/adminSettingsRoutes");

const app = express();
const port = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Static uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Connect to MongoDB before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

// Root Route
app.get("/", (req, res) => {
  res.send("Welcome to ServiceHub API!");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Service Routes
app.use("/api/services", serviceRoutes);

// Customer Routes
app.use("/api/customer/dashboard", customerDashboardRoutes);
app.use("/api/bookings", bookingRoutes);
app.use("/api/saved-services", savedServiceRoutes);
app.use("/api/customer/profile", customerProfileRoutes);
app.use("/api/support", supportRoutes);
app.use("/api/reviews", reviewRoutes);

// Provider Routes
app.use("/api/provider/dashboard", providerDashboardRoutes);
app.use("/api/provider/services", providerServiceRoutes);
app.use("/api/provider/bookings", providerBookingRoutes);
app.use("/api/provider/profile", providerProfileRoutes);
app.use("/api/provider/settings", providerSettingsRoutes);

// Admin Routes
app.use("/api/admin/dashboard", adminDashboardRoutes);
app.use("/api/admin/users", adminUserRoutes);
app.use("/api/admin/providers", adminProviderRoutes);
app.use("/api/admin/services", adminServiceRoutes);
app.use("/api/admin/bookings", adminBookingRoutes);
app.use("/api/admin/support", adminSupportRoutes);
app.use("/api/admin/settings", adminSettingsRoutes);

// Protected Test API
app.get("/api/auth/me", protect, (req, res) => {
  res.status(200).json({
    success: true,
    message: "User authenticated successfully",
    user: req.user,
  });
});

// Admin Only Test API
app.get(
  "/api/admin/test",
  protect,
  authorizeRoles("ADMIN"),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: "Welcome Admin! You have access.",
      user: req.user,
    });
  }
);

// Export Express app for Vercel
module.exports = app;

// Start server only when running locally
if (require.main === module) {
  connectDB()
    .then(() => {
      app.listen(port, () => {
        console.log(`ServiceHub server running on port ${port}`);
      });
    })
    .catch((error) => {
      console.error("Server startup failed:", error.message);
      process.exit(1);
    });
}
