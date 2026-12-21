
const User = require("../models/User");
const Service = require("../models/Service");

// Get all providers
const getAllProviders = async (req, res) => {
  try {
    const providers = await User.find({ role: "PROVIDER" })
      .select("-password")
      .sort({ createdAt: -1 })
      .lean();

    const providersWithStats = await Promise.all(
      providers.map(async (provider) => {
        const services = await Service.find({
          provider: provider._id,
        })
          .select("name category price status isActive averageRating totalReviews")
          .sort({ createdAt: -1 })
          .lean();

        return {
          ...provider,
          totalServices: services.length,
          activeServices: services.filter(
            (service) => service.isActive
          ).length,
          pendingServices: services.filter(
            (service) => service.status === "PENDING"
          ).length,
          approvedServices: services.filter(
            (service) => service.status === "APPROVED"
          ).length,
          services,
        };
      })
    );

    return res.status(200).json({
      success: true,
      message: "Providers retrieved successfully.",
      totalProviders: providersWithStats.length,
      providers: providersWithStats,
    });
  } catch (error) {
    console.error("Get All Providers Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve providers.",
    });
  }
};

module.exports = {
  getAllProviders,
};
