
const User = require("../models/User");
const Service = require("../models/Service");
const Booking = require("../models/Booking");

// Get admin dashboard statistics
const getAdminDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalCustomers,
      totalProviders,
      activeUsers,
      inactiveUsers,
      totalServices,
      pendingServices,
      approvedServices,
      rejectedServices,
      totalBookings,
      pendingBookings,
      confirmedBookings,
      inProgressBookings,
      completedBookings,
      cancelledBookings,
      recentBookings,
      recentUsers,
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ role: "CUSTOMER" }),
      User.countDocuments({ role: "PROVIDER" }),
      User.countDocuments({ isActive: true }),
      User.countDocuments({ isActive: false }),

      Service.countDocuments({ isActive: true }),
      Service.countDocuments({ status: "PENDING", isActive: true }),
      Service.countDocuments({ status: "APPROVED", isActive: true }),
      Service.countDocuments({ status: "REJECTED", isActive: true }),

      Booking.countDocuments(),
      Booking.countDocuments({ status: "PENDING" }),
      Booking.countDocuments({ status: "CONFIRMED" }),
      Booking.countDocuments({ status: "IN_PROGRESS" }),
      Booking.countDocuments({ status: "COMPLETED" }),
      Booking.countDocuments({ status: "CANCELLED" }),

      Booking.find()
        .populate("customer", "name email")
        .populate("provider", "name email")
        .populate("service", "name category price")
        .sort({ createdAt: -1 })
        .limit(5),

      User.find()
        .select("-password")
        .sort({ createdAt: -1 })
        .limit(5),
    ]);

    return res.status(200).json({
      success: true,
      message: "Admin dashboard data retrieved successfully.",

      stats: {
        totalUsers,
        totalCustomers,
        totalProviders,
        activeUsers,
        inactiveUsers,

        totalServices,
        pendingServices,
        approvedServices,
        rejectedServices,

        totalBookings,
        pendingBookings,
        confirmedBookings,
        inProgressBookings,
        completedBookings,
        cancelledBookings,
      },

      recentBookings,
      recentUsers,
    });
  } catch (error) {
    console.error("Get Admin Dashboard Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve admin dashboard data.",
    });
  }
};

module.exports = {
  getAdminDashboard,
};
