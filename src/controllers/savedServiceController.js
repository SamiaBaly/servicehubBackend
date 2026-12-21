
const SavedService = require("../models/SavedService");
const Service = require("../models/Service");

// Save a service
const saveService = async (req, res) => {
  try {
    const { serviceId } = req.body;

    if (!serviceId) {
      return res.status(400).json({
        success: false,
        message: "Service ID is required.",
      });
    }

    const service = await Service.findOne({
      _id: serviceId,
      status: "APPROVED",
      isActive: true,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    const existingSavedService = await SavedService.findOne({
      customer: req.user._id,
      service: serviceId,
    });

    if (existingSavedService) {
      return res.status(409).json({
        success: false,
        message: "Service is already saved.",
      });
    }

    const savedService = await SavedService.create({
      customer: req.user._id,
      service: serviceId,
    });

    res.status(201).json({
      success: true,
      message: "Service saved successfully.",
      savedService,
    });
  } catch (error) {
    console.error("Save Service Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "Service is already saved.",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to save service.",
    });
  }
};

// Get customer saved services
const getSavedServices = async (req, res) => {
  try {
    const savedServices = await SavedService.find({
      customer: req.user._id,
    })
      .populate({
        path: "service",
        match: { status: "APPROVED", isActive: true },
        populate: {
          path: "provider",
          select: "name email phone",
        },
      })
      .sort({ createdAt: -1 });

    const services = savedServices
      .filter((item) => item.service !== null)
      .map((item) => ({
        _id: item._id,
        savedAt: item.createdAt,
        service: item.service,
      }));

    res.status(200).json({
      success: true,
      message: "Saved services retrieved successfully.",
      totalSavedServices: services.length,
      savedServices: services,
    });
  } catch (error) {
    console.error("Get Saved Services Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve saved services.",
    });
  }
};

// Remove a saved service
const removeSavedService = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const savedService = await SavedService.findOneAndDelete({
      customer: req.user._id,
      service: serviceId,
    });

    if (!savedService) {
      return res.status(404).json({
        success: false,
        message: "Saved service not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service removed from saved list.",
    });
  } catch (error) {
    console.error("Remove Saved Service Error:", error);

    res.status(error.name === "CastError" ? 400 : 500).json({
      success: false,
      message:
        error.name === "CastError"
          ? "Invalid service ID."
          : "Failed to remove saved service.",
    });
  }
};

module.exports = {
  saveService,
  getSavedServices,
  removeSavedService,
};
