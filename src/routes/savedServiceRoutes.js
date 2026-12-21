
const express = require("express");
const router = express.Router();

const {
  saveService,
  getSavedServices,
  removeSavedService,
} = require("../controllers/savedServiceController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

router.use(protect, authorizeRoles("CUSTOMER"));

router.post("/", saveService);
router.get("/", getSavedServices);
router.delete("/:serviceId", removeSavedService);

module.exports = router;
