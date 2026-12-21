
const express = require("express");
const router = express.Router();

const {
  createReview,
  getMyReviews,
  getServiceReviews,
} = require("../controllers/reviewController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

// Customer-only review routes
router.post("/", protect, authorizeRoles("CUSTOMER"), createReview);
router.get("/my-reviews", protect, authorizeRoles("CUSTOMER"), getMyReviews);

// Public service reviews
router.get("/service/:serviceId", getServiceReviews);

module.exports = router;
