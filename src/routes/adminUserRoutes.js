
const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  updateUserStatus,
  updateUserRole,
} = require("../controllers/adminUserController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllUsers);

router.patch("/:id/status", updateUserStatus);

router.patch("/:id/role", updateUserRole);

module.exports = router;
