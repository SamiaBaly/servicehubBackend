
const Booking = require("../models/Booking");

// Get all bookings for admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("customer", "name email phone profileImage")
      .populate("provider", "name email phone profileImage")
      .populate("service", "name category image price duration")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully.",
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get All Admin Bookings Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve bookings.",
    });
  }
};

// Get booking details for admin
const getBookingDetails = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate("customer", "name email phone profileImage")
      .populate("provider", "name email phone profileImage")
      .populate("service", "name category image price duration description");

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Booking details retrieved successfully.",
      booking,
    });
  } catch (error) {
    console.error("Get Admin Booking Details Error:", error);

    return res.status(error.name === "CastError" ? 400 : 500).json({
      success: false,
      message:
        error.name === "CastError"
          ? "Invalid booking ID."
          : "Failed to retrieve booking details.",
    });
  }
};

// Update booking status by admin
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      "PENDING",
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

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    booking.status = status;
    await booking.save();

    const updatedBooking = await Booking.findById(booking._id)
      .populate("customer", "name email phone")
      .populate("provider", "name email phone")
      .populate("service", "name category image price duration");

    return res.status(200).json({
      success: true,
      message: "Booking status updated successfully.",
      booking: updatedBooking,
    });
  } catch (error) {
    console.error("Update Admin Booking Status Error:", error);

    return res.status(error.name === "CastError" ? 400 : 500).json({
      success: false,
      message:
        error.name === "CastError"
          ? "Invalid booking ID."
          : "Failed to update booking status.",
    });
  }
};

module.exports = {
  getAllBookings,
  getBookingDetails,
  updateBookingStatus,
};
