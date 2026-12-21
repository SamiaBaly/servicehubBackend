
const User = require("../models/User");

// Get customer profile
const getCustomerProfile = async (req, res) => {
  try {
    const customer = await User.findOne({
      _id: req.user._id,
      role: "CUSTOMER",
    }).select("-password");

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Customer profile retrieved successfully.",
      user: customer,
    });
  } catch (error) {
    console.error("Get Customer Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve customer profile.",
    });
  }
};

// Update customer profile
const updateCustomerProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;

    if (name !== undefined && !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name cannot be empty.",
      });
    }

    if (phone !== undefined && typeof phone !== "string") {
      return res.status(400).json({
        success: false,
        message: "Invalid phone number.",
      });
    }

    const customer = await User.findOne({
      _id: req.user._id,
      role: "CUSTOMER",
    });

    if (!customer) {
      return res.status(404).json({
        success: false,
        message: "Customer profile not found.",
      });
    }

    if (name !== undefined) {
      customer.name = name.trim();
    }

    if (phone !== undefined) {
      customer.phone = phone.trim();
    }

    if (req.file) {
      customer.profileImage = `/uploads/profiles/${req.file.filename}`;
    }

    await customer.save();

    const updatedCustomer = await User.findById(customer._id).select(
      "-password"
    );

    return res.status(200).json({
      success: true,
      message: "Profile updated successfully.",
      user: updatedCustomer,
    });
  } catch (error) {
    console.error("Update Customer Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update profile.",
    });
  }
};

module.exports = {
  getCustomerProfile,
  updateCustomerProfile,
};
