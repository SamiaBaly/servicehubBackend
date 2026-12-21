
const Booking = require("../models/Booking");
const Service = require("../models/Service");

// @desc    Create a new booking
// @route   POST /api/bookings
// @access  Private (CUSTOMER)
const createBooking = async (req, res) => {
  try {
    const {
      serviceId,
      bookingDate,
      timeSlot,
      address,
      note,
    } = req.body;

    // Validate required fields
    if (!serviceId || !bookingDate || !timeSlot || !address) {
      return res.status(400).json({
        success: false,
        message: "Service, booking date, time slot and address are required.",
      });
    }

    // Find approved and active service
    const service = await Service.findOne({
      _id: serviceId,
      status: "APPROVED",
      isActive: true,
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found or currently unavailable.",
      });
    }

    // Check for an existing active booking
    const existingBooking = await Booking.findOne({
      customer: req.user._id,
      service: service._id,
      status: {
        $in: ["PENDING", "CONFIRMED", "IN_PROGRESS"],
      },
    });

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message:
          "You already have an active booking for this service. Complete or cancel your existing booking before booking again.",
        existingBooking,
      });
    }

    // Validate booking date
    const selectedDate = new Date(bookingDate);

    if (Number.isNaN(selectedDate.getTime())) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid booking date.",
      });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    selectedDate.setHours(0, 0, 0, 0);

    if (selectedDate < today) {
      return res.status(400).json({
        success: false,
        message: "Booking date cannot be in the past.",
      });
    }

    // Create booking
    const booking = await Booking.create({
      customer: req.user._id,
      provider: service.provider,
      service: service._id,
      bookingDate,
      timeSlot: timeSlot.trim(),
      address: address.trim(),
      note: note ? note.trim() : "",
      price: service.price,
      status: "PENDING",
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("service", "name category image price duration")
      .populate("provider", "name email phone")
      .populate("customer", "name email phone");

    return res.status(201).json({
      success: true,
      message: "Booking created successfully.",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error("Create Booking Error:", error);

    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid service ID.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Failed to create booking.",
    });
  }
};

// @desc    Get customer's bookings
// @route   GET /api/bookings/my-bookings
// @access  Private (CUSTOMER)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      customer: req.user._id,
    })
      .populate("service", "name category image price duration")
      .populate("provider", "name email phone")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      message: "Bookings retrieved successfully",
      totalBookings: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error("Get My Bookings Error:", error);

    res.status(500).json({
      success: false,
      message: "Failed to retrieve bookings",
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
};
