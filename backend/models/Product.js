
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    sku: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
      trim: true
    },
    category: {
      type: String,
      required: true
    },
    width: {
      type: Number,
      required: true,
      min: 0
    },
    thickness: {
      type: Number,
      required: true,
      min: 0
    },
    brand: {
      type: String,
      required: true
    },
    standardRollLength: {
      type: Number,
      required: true,
      min: 0.01
    },
    purchasePrice: {
      type: Number,
      required: true,
      min: 0
    },
    sellingPrice: {
      type: Number,
      required: true,
      min: 0
    },
    minimumStock: {
      type: Number,
      required: true,
      min: 0,
      default: 5
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
