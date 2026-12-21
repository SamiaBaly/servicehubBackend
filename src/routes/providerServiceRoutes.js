const express = require("express");
const router = express.Router();

const {
  getMyServices,
  createService,
  updateService,
  deleteService,
} = require("../controllers/providerServiceController");

const {
  protect,
  authorizeRoles,
} = require("../middleware/authMiddleware");

const upload = require("../middleware/serviceUploadMiddleware");

router.use(protect, authorizeRoles("PROVIDER"));

router.get("/", getMyServices);

router.post("/", upload.single("image"), createService);

router.put("/:id", upload.single("image"), updateService);

router.delete("/:id", deleteService);

module.exports = router;