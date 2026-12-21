
const mongoose = require("mongoose");

const savedServiceSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
  },
  { timestamps: true }
);

// একই Customer একই Service একাধিকবার save করতে পারবে না।
savedServiceSchema.index(
  { customer: 1, service: 1 },
  { unique: true }
);

const SavedService = mongoose.model("SavedService", savedServiceSchema);

module.exports = SavedService;
