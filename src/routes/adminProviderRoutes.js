
const express = require("express");
const router = express.Router();

const {
  getAllProviders,
} = require("../controllers/adminProviderController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllProviders);

module.exports = router;
