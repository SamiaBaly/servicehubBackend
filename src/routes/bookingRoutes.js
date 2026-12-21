
const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
} = require("../controllers/bookingController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Create new booking
router.post(
  "/",
  protect,
  authorizeRoles("CUSTOMER"),
  createBooking
);

// Get customer's bookings
router.get(
  "/my-bookings",
  protect,
  authorizeRoles("CUSTOMER"),
  getMyBookings
);

module.exports = router;
