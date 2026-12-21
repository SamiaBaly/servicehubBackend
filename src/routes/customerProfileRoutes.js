
const express = require("express");
const router = express.Router();

const {
  getCustomerProfile,
  updateCustomerProfile,
} = require("../controllers/customerProfileController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/uploadMiddleware");

router.use(protect, authorizeRoles("CUSTOMER"));

router.get("/", getCustomerProfile);

router.put(
  "/",
  upload.single("profileImage"),
  updateCustomerProfile
);

module.exports = router;
