
const Review = require("../models/Review");
const Booking = require("../models/Booking");
const Service = require("../models/Service");

// Create a review for a completed booking
const createReview = async (req, res) => {
  try {
    const { bookingId, rating, comment } = req.body;

    if (!bookingId || !rating || !comment) {
      return res.status(400).json({
        success: false,
        message: "Booking, rating and comment are required.",
      });
    }

    const parsedRating = Number(rating);

    if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be an integer between 1 and 5.",
      });
    }

    if (typeof comment !== "string" || comment.trim().length < 5 || comment.trim().length > 1000) {
      return res.status(400).json({
        success: false,
        message: "Review must be between 5 and 1000 characters.",
      });
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      customer: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found.",
      });
    }

    if (booking.status !== "COMPLETED") {
      return res.status(400).json({
        success: false,
        message: "You can only review completed bookings.",
      });
    }

    const existingReview = await Review.findOne({ booking: booking._id });

    if (existingReview) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this booking.",
      });
    }

    const review = await Review.create({
      booking: booking._id,
      customer: booking.customer,
      provider: booking.provider,
      service: booking.service,
      rating: parsedRating,
      comment: comment.trim(),
    });

    const ratingStats = await Review.aggregate([
      {
        $match: {
          service: booking.service,
        },
      },
      {
        $group: {
          _id: "$service",
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 },
        },
      },
    ]);

    const stats = ratingStats[0];

    await Service.findByIdAndUpdate(booking.service, {
      averageRating: stats.averageRating,
      totalReviews: stats.totalReviews,
    });

    const populatedReview = await Review.findById(review._id)
      .populate("customer", "name profileImage")
      .populate("provider", "name")
      .populate("service", "name");

    return res.status(201).json({
      success: true,
      message: "Review submitted successfully.",
      review: populatedReview,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already reviewed this booking.",
      });
    }

    console.error("Create Review Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to submit review.",
    });
  }
};

// Get reviews submitted by the logged-in customer
const getMyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      customer: req.user._id,
    })
      .populate("service", "name category image")
      .populate("booking", "bookingDate status")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get My Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve reviews.",
    });
  }
};

// Get all reviews for a service
const getServiceReviews = async (req, res) => {
  try {
    const { serviceId } = req.params;

    const reviews = await Review.find({ service: serviceId })
      .populate("customer", "name profileImage")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      totalReviews: reviews.length,
      reviews,
    });
  } catch (error) {
    console.error("Get Service Reviews Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service reviews.",
    });
  }
};

module.exports = {
  createReview,
  getMyReviews,
  getServiceReviews,
};
