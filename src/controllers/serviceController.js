
const Service = require("../models/Service");

// Get all approved services
const getAllServices = async (req, res) => {
  try {
    const services = await Service.find({
      status: "APPROVED",
      isActive: true,
    })
      .populate("provider", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Services retrieved successfully",
      totalServices: services.length,
      services,
    });
  } catch (error) {
    console.error("Get Services Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve services",
    });
  }
};

// Get single service details
const getServiceById = async (req, res) => {
  try {
    const service = await Service.findOne({
      _id: req.params.id,
      status: "APPROVED",
      isActive: true,
    }).populate("provider", "name email phone");

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found or unavailable",
      });
    }

    res.status(200).json({
      success: true,
      message: "Service details retrieved successfully",
      service,
    });
  } catch (error) {
    console.error("Get Service Details Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID",
      });
    }

    res.status(500).json({
      success: false,
      message: "Failed to retrieve service details",
    });
  }
};

module.exports = {
  getAllServices,
  getServiceById,
};
