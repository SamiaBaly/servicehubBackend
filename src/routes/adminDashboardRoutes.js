
const express = require("express");
const router = express.Router();

const {
  getAdminDashboard,
} = require("../controllers/adminDashboardController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAdminDashboard);

module.exports = router;
