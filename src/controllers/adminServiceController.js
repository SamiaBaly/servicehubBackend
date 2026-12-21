
const Service = require("../models/Service");
const User = require("../models/User");

// Get all services for admin
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find()
      .populate("provider", "name email phone profileImage")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Services retrieved successfully.",
      totalServices: services.length,
      services,
    });
  } catch (error) {
    console.error("Get All Admin Services Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve services.",
    });
  }
};

// Get single service details
const getServiceDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findById(id)
      .populate("provider", "name email phone profileImage")
      .lean();

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Service details retrieved successfully.",
      service,
    });
  } catch (error) {
    console.error("Get Admin Service Details Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service details.",
    });
  }
};

// Update service approval status
const updateServiceStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!["APPROVED", "REJECTED"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid service status.",
      });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    service.status = status;
    await service.save();

    return res.status(200).json({
      success: true,
      message: `Service ${status.toLowerCase()} successfully.`,
      service,
    });
  } catch (error) {
    console.error("Update Service Status Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update service status.",
    });
  }
};

// Update service active status
const updateServiceActiveStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid active status.",
      });
    }

    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found.",
      });
    }

    service.isActive = isActive;
    await service.save();

    return res.status(200).json({
      success: true,
      message: `Service ${isActive ? "activated" : "deactivated"
        } successfully.`,
      service,
    });
  } catch (error) {
    console.error("Update Service Active Status Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update service active status.",
    });
  }
};

module.exports = {
  getAllServices,
  getServiceDetails,
  updateServiceStatus,
  updateServiceActiveStatus,
};
