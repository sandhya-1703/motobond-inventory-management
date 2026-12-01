
const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
  {
    transactionId: {
      type: String,
      required: true,
      unique: true
    },
    type: {
      type: String,
      enum: ["STOCK_IN", "CUT", "ADJUSTMENT", "DAMAGED"],
      required: true
    },
    product: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true
    },
    roll: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Roll",
      required: true
    },
    vendor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor"
    },
    quantity: {
      type: Number,
      required: true,
      min: 0.01
    },
    previousLength: {
      type: Number,
      default: 0
    },
    remainingLength: {
      type: Number,
      default: 0
    },
    reference: String,
    notes: String,
    transactionDate: {
      type: Date,
      default: Date.now
    }
  },
  { timestamps: true }
);

transactionSchema.index({ product: 1, transactionDate: -1 });

module.exports = mongoose.model("Transaction", transactionSchema);
