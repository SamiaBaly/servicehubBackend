
const express = require("express");
const router = express.Router();

const {
  getAllBookings,
  getBookingDetails,
  updateBookingStatus,
} = require("../controllers/adminBookingController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllBookings);
router.get("/:id", getBookingDetails);
router.patch("/:id/status", updateBookingStatus);

module.exports = router;
