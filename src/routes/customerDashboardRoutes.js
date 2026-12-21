
const express = require("express");
const router = express.Router();

const {
  getCustomerDashboard,
} = require("../controllers/customerDashboardController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.get(
  "/",
  protect,
  authorizeRoles("CUSTOMER"),
  getCustomerDashboard
);

module.exports = router;
