
const express = require("express");
const router = express.Router();

const {
  getAdminSettings,
  changeAdminPassword,
} = require("../controllers/adminSettingsController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

// Get admin account information
router.get("/", getAdminSettings);

// Change admin password
router.put("/change-password", changeAdminPassword);

module.exports = router;
