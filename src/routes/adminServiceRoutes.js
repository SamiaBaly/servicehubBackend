
const express = require("express");
const router = express.Router();

const {
  getAllServices,
  getServiceDetails,
  updateServiceStatus,
  updateServiceActiveStatus,
} = require("../controllers/adminServiceController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllServices);
router.get("/:id", getServiceDetails);
router.patch("/:id/status", updateServiceStatus);
router.patch("/:id/active-status", updateServiceActiveStatus);

module.exports = router;
