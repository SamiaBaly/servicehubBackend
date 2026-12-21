
const Service = require("../models/Service");
const Booking = require("../models/Booking");

// Get provider dashboard statistics
const getProviderDashboard = async (req, res) => {
  try {
    const providerId = req.user._id;

    const activeServiceFilter = {
      provider: providerId,
      isActive: true,
    };

    const [
      totalServices,
      pendingServices,
      approvedServices,
      rejectedServices,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      recentBookings,
    ] = await Promise.all([
      Service.countDocuments(activeServiceFilter),

      Service.countDocuments({
        ...activeServiceFilter,
        status: "PENDING",
      }),

      Service.countDocuments({
        ...activeServiceFilter,
        status: "APPROVED",
      }),

      Service.countDocuments({
        ...activeServiceFilter,
        status: "REJECTED",
      }),

      Booking.countDocuments({ provider: providerId }),

      Booking.countDocuments({
        provider: providerId,
        status: "PENDING",
      }),

      Booking.countDocuments({
        provider: providerId,
        status: "CONFIRMED",
      }),

      Booking.countDocuments({
        provider: providerId,
        status: "COMPLETED",
      }),

      Booking.countDocuments({
        provider: providerId,
        status: "CANCELLED",
      }),

      Booking.find({ provider: providerId })
        .populate("customer", "name email phone")
        .populate("service", "name category price image")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    return res.status(200).json({
      success: true,
      message: "Provider dashboard data retrieved successfully.",
      stats: {
        totalServices,
        pendingServices,
        approvedServices,
        rejectedServices,
        totalBookings,
        pendingBookings,
        confirmedBookings,
        completedBookings,
        cancelledBookings,
      },
      recentBookings,
    });
  } catch (error) {
    console.error("Get Provider Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve provider dashboard data.",
    });
  }
};

module.exports = {
  getProviderDashboard,
};
