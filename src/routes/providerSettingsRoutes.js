
const express = require("express");
const router = express.Router();

const {
  changeProviderPassword,
} = require("../controllers/providerSettingsController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("PROVIDER"));

router.put("/change-password", changeProviderPassword);

module.exports = router;
