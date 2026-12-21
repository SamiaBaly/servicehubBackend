
const User = require("../models/User");

const getProviderProfile = async (req, res) => {
  try {
    const provider = await User.findById(req.user._id).select("-password");

    if (!provider || provider.role !== "PROVIDER") {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Provider profile retrieved successfully.",
      user: provider,
    });
  } catch (error) {
    console.error("Get Provider Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve provider profile.",
    });
  }
};

const updateProviderProfile = async (req, res) => {
  try {
    const { name, phone } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Name is required.",
      });
    }

    const provider = await User.findOne({
      _id: req.user._id,
      role: "PROVIDER",
    });

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider profile not found.",
      });
    }

    provider.name = name.trim();
    provider.phone = phone ? phone.trim() : "";

    if (req.file) {
      provider.profileImage = `/uploads/profiles/${req.file.filename}`;
    }

    await provider.save();

    const updatedProvider = await User.findById(provider._id).select(
      "-password"
    );

    return res.status(200).json({
      success: true,
      message: "Provider profile updated successfully.",
      user: updatedProvider,
    });
  } catch (error) {
    console.error("Update Provider Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update provider profile.",
    });
  }
};

module.exports = {
  getProviderProfile,
  updateProviderProfile,
};
