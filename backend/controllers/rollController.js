
const Roll = require("../models/Roll");

// Get all rolls, with optional product filter
const getRolls = async (req, res) => {
  try {
    const filter = {};

    if (req.query.productId) {
      filter.product = req.query.productId;
    }

    if (req.query.status) {
      filter.status = req.query.status;
    }

    const rolls = await Roll.find(filter)
      .populate("product", "name sku")
      .populate("vendor", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: rolls.length,
      data: rolls
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch rolls",
      error: error.message
    });
  }
};

module.exports = { getRolls };
