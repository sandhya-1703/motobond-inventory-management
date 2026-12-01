
const mongoose = require("mongoose");

const rollSchema = new mongoose.Schema(
  {
    rollId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: true
    },
    originalLength: {
      type: Number,
      required: true,
      min: 0.01
    },
    remainingLength: {
      type: Number,
      required: true,
      min: 0
    },
    status: {
      type: String,
      enum: ["AVAILABLE", "DAMAGED", "CONSUMED"],
      default: "AVAILABLE"
    },
    purchaseDate: {
      type: Date,
      default: Date.now
    },
    purchaseReference: String
  },
  { timestamps: true }
);

rollSchema.index({ product: 1, status: 1 });

module.exports = mongoose.model("Roll", rollSchema);
