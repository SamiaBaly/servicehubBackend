
const mongoose = require("mongoose");
const Booking = require("../models/Booking");

const getProviderBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      provider: req.user._id,
    })
      .populate("customer", "name email phone profileImage")
      .populate("service", "name category price duration image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Provider bookings retrieved successfully.",
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get Provider Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve provider bookings.",
    });
  }
};

const updateProviderBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID.",
      });
    }

    const allowedStatuses = [
      "CONFIRMED",
      "IN_PROGRESS",
      "COMPLETED",
      "CANCELLED",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status.",
      });
    }

    const booking = await Booking.findOne({
      _id: id,
      provider: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found or you are not authorized.",
      });
    }

    if (booking.status === "CANCELLED" || booking.status === "COMPLETED") {
      return res.status(400).json({
        success: false,
        message: "This booking can no longer be updated.",
      });
    }

    booking.status = status;
    await booking.save();

    await booking.populate([
      { path: "customer", select: "name email phone profileImage" },
      { path: "service", select: "name category price duration image" },
    ]);

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      booking,
    });
  } catch (error) {
    console.error("Update Provider Booking Status Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to update booking status.",
    });
  }
};

module.exports = {
  getProviderBookings,
  updateProviderBookingStatus,
};
