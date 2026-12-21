
const express = require("express");
const router = express.Router();

const {
  getProviderBookings,
  updateProviderBookingStatus,
} = require("../controllers/providerBookingController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("PROVIDER"));

router.get("/", getProviderBookings);
router.patch("/:id/status", updateProviderBookingStatus);

module.exports = router;
