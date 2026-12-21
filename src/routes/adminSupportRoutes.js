
const express = require("express");
const router = express.Router();

const {
  getAllSupportRequests,
  getSupportRequestDetails,
  updateSupportRequest,
} = require("../controllers/adminSupportController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

// Get all support requests
router.get("/", getAllSupportRequests);

// Get support request details
router.get("/:id", getSupportRequestDetails);

// Update support request status and admin reply
router.patch("/:id", updateSupportRequest);

module.exports = router;
