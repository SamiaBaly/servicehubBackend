
const Support = require("../models/Support");
const User = require("../models/User");

// Get all support requests
const getAllSupportRequests = async (req, res) => {
  try {
    const supportRequests = await Support.find()
      .populate("assignedModerator", "name email")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Support requests retrieved successfully.",
      totalRequests: supportRequests.length,
      supportRequests,
    });
  } catch (error) {
    console.error("Get All Support Requests Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve support requests.",
    });
  }
};

// Get support request details
const getSupportRequestDetails = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid support request ID.",
      });
    }

    const supportRequest = await Support.findById(id)
      .populate("assignedModerator", "name email")
      .lean();

    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: "Support request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Support request details retrieved successfully.",
      supportRequest,
    });
  } catch (error) {
    console.error("Get Support Request Details Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve support request details.",
    });
  }
};

// Update support request status and admin reply
const updateSupportRequest = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, adminReply } = req.body;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid support request ID.",
      });
    }

    const allowedStatuses = [
      "OPEN",
      "IN_PROGRESS",
      "RESOLVED",
      "CLOSED",
    ];

    if (
      status === undefined &&
      adminReply === undefined
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide a status or admin reply to update.",
      });
    }

    const updateData = {};

    if (status !== undefined) {
      if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          message: "Invalid support request status.",
        });
      }

      updateData.status = status;
    }

    if (adminReply !== undefined) {
      if (typeof adminReply !== "string") {
        return res.status(400).json({
          success: false,
          message: "Admin reply must be a string.",
        });
      }

      updateData.adminReply = adminReply.trim();
    }

    const supportRequest = await Support.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).populate("assignedModerator", "name email");

    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: "Support request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Support request updated successfully.",
      supportRequest,
    });
  } catch (error) {
    console.error("Update Support Request Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update support request.",
    });
  }
};

// Assign a moderator to a support request
const assignModerator = async (req, res) => {
  try {
    const { id } = req.params;
    const { moderatorId } = req.body;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid support request ID.",
      });
    }

    if (
      typeof moderatorId !== "string" ||
      !/^[0-9a-fA-F]{24}$/.test(moderatorId)
    ) {
      return res.status(400).json({
        success: false,
        message: "A valid moderator ID is required.",
      });
    }

    const moderator = await User.findOne({
      _id: moderatorId,
      role: "MODERATOR",
      isActive: true,
    }).select("_id");

    if (!moderator) {
      return res.status(404).json({
        success: false,
        message: "Active moderator not found.",
      });
    }

    const supportRequest = await Support.findByIdAndUpdate(
      id,
      { $set: { assignedModerator: moderator._id } },
      { new: true, runValidators: true }
    ).populate("assignedModerator", "name email");

    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: "Support request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Moderator assigned successfully.",
      supportRequest,
    });
  } catch (error) {
    console.error("Assign Moderator Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to assign moderator.",
    });
  }
};

// Remove assigned moderator
const removeModerator = async (req, res) => {
  try {
    const { id } = req.params;

    if (!/^[0-9a-fA-F]{24}$/.test(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid support request ID.",
      });
    }

    const supportRequest = await Support.findByIdAndUpdate(
      id,
      { $set: { assignedModerator: null } },
      { new: true, runValidators: true }
    ).populate("assignedModerator", "name email");

    if (!supportRequest) {
      return res.status(404).json({
        success: false,
        message: "Support request not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Moderator assignment removed successfully.",
      supportRequest,
    });
  } catch (error) {
    console.error("Remove Moderator Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to remove moderator assignment.",
    });
  }
};

module.exports = {
  getAllSupportRequests,
  getSupportRequestDetails,
  updateSupportRequest,
};
