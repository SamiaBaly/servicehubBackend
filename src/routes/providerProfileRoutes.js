
const express = require("express");
const router = express.Router();

const {
  getProviderProfile,
  updateProviderProfile,
} = require("../controllers/providerProfileController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

router.use(protect, authorizeRoles("PROVIDER"));

router.get("/", getProviderProfile);
router.put("/", upload.single("profileImage"), updateProviderProfile);

module.exports = router;
