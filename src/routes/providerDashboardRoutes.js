
const express = require("express");
const router = express.Router();

const {
  getProviderDashboard,
} = require("../controllers/providerDashboardController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.get(
  "/",
  protect,
  authorizeRoles("PROVIDER"),
  getProviderDashboard
);

module.exports = router;
