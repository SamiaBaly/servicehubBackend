
const Booking = require("../models/Booking");

const getCustomerDashboard = async (req, res) => {
  try {
    const customerId = req.user._id;

    const [
      totalBookings,
      pendingBookings,
      confirmedBookings,
      completedBookings,
      cancelledBookings,
      recentBookings,
    ] = await Promise.all([
      Booking.countDocuments({ customer: customerId }),

      Booking.countDocuments({
        customer: customerId,
        status: "PENDING",
      }),

      Booking.countDocuments({
        customer: customerId,
        status: "CONFIRMED",
      }),

      Booking.countDocuments({
        customer: customerId,
        status: "COMPLETED",
      }),

      Booking.countDocuments({
        customer: customerId,
        status: "CANCELLED",
      }),

      Booking.find({ customer: customerId })
        .populate("service", "name category image price")
        .populate("provider", "name email phone")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    res.status(200).json({
      success: true,
      message: "Customer dashboard data retrieved successfully",
      stats: {
        totalBookings,
        pendingBookings,
        confirmedBookings,
        completedBookings,
        cancelledBookings,
      },
      recentBookings,
    });
  } catch (error) {
    console.error("Customer Dashboard Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve customer dashboard data",
    });
  }
};

module.exports = { getCustomerDashboard };
