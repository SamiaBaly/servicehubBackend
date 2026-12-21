
const Service = require("../models/Service");

// Get all services created by the logged-in provider
const getMyServices = async (req, res) => {
  try {
    const services = await Service.find({
      provider: req.user._id,
      isActive: true,
    }).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Provider services retrieved successfully.",
      totalServices: services.length,
      services,
    });
  } catch (error) {
    console.error("Get Provider Services Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve provider services.",
    });
  }
};

// Create a new service
const createService = async (req, res) => {
  try {
    const {
      name,
      description,
      category,
      price,
      duration,
    } = req.body;

    if (
      !name?.trim() ||
      !description?.trim() ||
      !category ||
      price === undefined ||
      !duration?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required service information.",
      });
    }

    const allowedCategories = [
      "Home Repair",
      "Cleaning",
      "Plumbing",
      "Electrical",
      "Painting",
      "AC Repair",
      "Other",
    ];

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service category.",
      });
    }

    const servicePrice = Number(price);

    if (!Number.isFinite(servicePrice) || servicePrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid service price.",
      });
    }

    const service = await Service.create({
      provider: req.user._id,
      name: name.trim(),
      description: description.trim(),
      category,
      price: servicePrice,
      duration: duration.trim(),
      image: req.file
        ? `/uploads/services/${req.file.filename}`
        : "",
      status: "PENDING",
    });

    return res.status(201).json({
      success: true,
      message:
        "Service submitted successfully. Waiting for admin approval.",
      service,
    });
  } catch (error) {
    console.error("Create Provider Service Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create service.",
    });
  }
};

// Update an existing service
const updateService = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      name,
      description,
      category,
      price,
      duration,
    } = req.body;

    const service = await Service.findOne({
      _id: id,
      provider: req.user._id,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found or you are not authorized to update it.",
      });
    }

    const allowedCategories = [
      "Home Repair",
      "Cleaning",
      "Plumbing",
      "Electrical",
      "Painting",
      "AC Repair",
      "Other",
    ];

    if (
      !name?.trim() ||
      !description?.trim() ||
      !category ||
      price === undefined ||
      !duration?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required service information.",
      });
    }

    if (!allowedCategories.includes(category)) {
      return res.status(400).json({
        success: false,
        message: "Invalid service category.",
      });
    }

    const servicePrice = Number(price);

    if (!Number.isFinite(servicePrice) || servicePrice < 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid service price.",
      });
    }

    service.name = name.trim();
    service.description = description.trim();
    service.category = category;
    service.price = servicePrice;
    service.duration = duration.trim();

    if (req.file) {
      service.image = `/uploads/services/${req.file.filename}`;
    }

    service.status = "PENDING";

    await service.save();

    return res.status(200).json({
      success: true,
      message: "Service updated successfully. Waiting for admin approval.",
      service,
    });
  } catch (error) {
    console.error("Update Provider Service Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to update service.",
    });
  }
};

// Delete a service (soft delete)
const deleteService = async (req, res) => {
  try {
    const { id } = req.params;

    const service = await Service.findOne({
      _id: id,
      provider: req.user._id,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found or you are not authorized to delete it.",
      });
    }

    if (!service.isActive) {
      return res.status(400).json({
        success: false,
        message: "This service is already deleted.",
      });
    }

    service.isActive = false;

    await service.save();

    return res.status(200).json({
      success: true,
      message: "Service deleted successfully.",
    });
  } catch (error) {
    console.error("Delete Provider Service Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to delete service.",
    });
  }
};

module.exports = {
  getMyServices,
  createService,
  updateService,
  deleteService,
};
