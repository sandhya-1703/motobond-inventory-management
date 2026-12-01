
const Transaction = require("../models/Transaction");

const getStockHistory = async (req, res) => {
  try {
    const { productId, type, startDate, endDate } = req.query;

    const filter = {};

    if (productId) {
      filter.product = productId;
    }

    if (type) {
      filter.type = type.toUpperCase();
    }

    if (startDate || endDate) {
      filter.transactionDate = {};

      if (startDate) {
        filter.transactionDate.$gte = new Date(startDate);
      }

      if (endDate) {
        const end = new Date(endDate);
        end.setHours(23, 59, 59, 999);
        filter.transactionDate.$lte = end;
      }
    }

    const history = await Transaction.find(filter)
      .populate("product", "name sku")
      .populate("roll", "rollId")
      .populate("vendor", "name")
      .sort({ transactionDate: -1 });

    res.status(200).json({
      success: true,
      count: history.length,
      data: history
    });

  } catch (error) {
    console.error("Stock history error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch stock history",
      error: error.message
    });
  }
};

module.exports = { getStockHistory };
