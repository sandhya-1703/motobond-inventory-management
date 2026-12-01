
const mongoose = require("mongoose");
const Product = require("../models/Product");
const Vendor = require("../models/Vendor");
const Roll = require("../models/Roll");
const Transaction = require("../models/Transaction");

// Receive new stock
const receiveStock = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      productId,
      vendorId,
      numberOfRolls,
      lengthPerRoll,
      purchaseReference,
      notes
    } = req.body;

    if (!productId || !vendorId || !numberOfRolls || !lengthPerRoll) {
      return res.status(400).json({
        success: false,
        message: "Product, vendor, number of rolls and length are required"
      });
    }

    if (!mongoose.isValidObjectId(productId) ||
        !mongoose.isValidObjectId(vendorId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid product or vendor ID"
      });
    }

    if (!Number.isInteger(Number(numberOfRolls)) ||
        Number(numberOfRolls) < 1 ||
        Number(numberOfRolls) > 500) {
      return res.status(400).json({
        success: false,
        message: "Number of rolls must be between 1 and 500"
      });
    }

    const rollsCount = Number(numberOfRolls);
    const rollLength = Number(lengthPerRoll);

    if (!Number.isFinite(rollLength) || rollLength <= 0) {
      return res.status(400).json({
        success: false,
        message: "Roll length must be greater than zero"
      });
    }

    const product = await Product.findOne({
      _id: productId,
      isActive: true
    });

    const vendor = await Vendor.findOne({
      _id: vendorId,
      isActive: true
    });

    if (!product || !vendor) {
      return res.status(404).json({
        success: false,
        message: "Active product or vendor not found"
      });
    }

    await session.withTransaction(async () => {
      const rollDocuments = [];
      const transactionDocuments = [];

      for (let i = 0; i < rollsCount; i++) {
        const rollId = `MB-${Date.now()}-${Math.random()
          .toString(36).slice(2, 8).toUpperCase()}`;

        const roll = new Roll({
          rollId,
          product: productId,
          vendor: vendorId,
          originalLength: rollLength,
          remainingLength: rollLength,
          status: "AVAILABLE",
          purchaseDate: new Date(),
          purchaseReference
        });

        rollDocuments.push(roll);

        transactionDocuments.push({
          transactionId: `TX-${Date.now()}-${i}-${Math.random()
            .toString(36).slice(2, 6).toUpperCase()}`,
          type: "STOCK_IN",
          product: productId,
          roll: roll._id,
          vendor: vendorId,
          quantity: rollLength,
          previousLength: 0,
          remainingLength: rollLength,
          reference: purchaseReference,
          notes
        });
      }

      await Roll.insertMany(rollDocuments, { session });
      await Transaction.insertMany(transactionDocuments, { session });
    });

    return res.status(201).json({
      success: true,
      message: "Stock received successfully",
      numberOfRolls: rollsCount,
      totalMetres: Number((rollsCount * rollLength).toFixed(3))
    });

  } catch (error) {
    console.error("Stock receipt error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to receive stock",
      error: error.message
    });

  } finally {
    await session.endSession();
  }
};

module.exports = { receiveStock };
