
const express = require("express");
const router = express.Router();

const { getAllUsers } = require("../controllers/adminUserController");
const { protect, authorizeRoles } = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("ADMIN"));

router.get("/", getAllUsers);

module.exports = router;
