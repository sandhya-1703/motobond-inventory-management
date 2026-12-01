
const Product = require("../models/Product");
const Roll = require("../models/Roll");
const Transaction = require("../models/Transaction");

const getDashboardStats = async (req, res) => {
  try {
    const [
      totalProducts,
      inventoryStats,
      recentMovements
    ] = await Promise.all([

      // Total active products
      Product.countDocuments({ isActive: true }),

      // Available inventory statistics
      Roll.aggregate([
        {
          $match: {
            status: "AVAILABLE",
            remainingLength: { $gt: 0 }
          }
        },
        {
          $group: {
            _id: "$product",
            availableRolls: { $sum: 1 },
            totalMetres: { $sum: "$remainingLength" }
          }
        },
        {
          $lookup: {
            from: "products",
            localField: "_id",
            foreignField: "_id",
            as: "product"
          }
        },
        { $unwind: "$product" },
        {
          $project: {
            availableRolls: 1,
            totalMetres: 1,
            purchasePrice: "$product.purchasePrice",
            minimumStock: "$product.minimumStock",
            name: "$product.name",
            sku: "$product.sku"
          }
        }
      ]),

      // Recent transactions
      Transaction.find()
        .populate("product", "name sku")
        .populate("roll", "rollId")
        .populate("vendor", "name")
        .sort({ transactionDate: -1 })
        .limit(10)
    ]);

    const availableRolls = inventoryStats.reduce(
      (sum, item) => sum + item.availableRolls, 0
    );

    const totalMetres = inventoryStats.reduce(
      (sum, item) => sum + item.totalMetres, 0
    );

    const inventoryValue = inventoryStats.reduce(
      (sum, item) =>
        sum + item.totalMetres * (item.purchasePrice || 0), 0
    );

    // Minimum stock is measured in metres
    const lowStockProducts = inventoryStats
      .filter(item => item.totalMetres <= item.minimumStock)
      .map(item => ({
        name: item.name,
        sku: item.sku,
        availableMetres: Number(item.totalMetres.toFixed(3)),
        minimumStock: item.minimumStock
      }));

    res.status(200).json({
      success: true,
      data: {
        totalProducts,
        availableRolls,
        totalMetres: Number(totalMetres.toFixed(3)),
        inventoryValue: Number(inventoryValue.toFixed(2)),
        lowStockCount: lowStockProducts.length,
        lowStockProducts,
        recentMovements
      }
    });

  } catch (error) {
    console.error("Dashboard error:", error);

    res.status(500).json({
      success: false,
      message: "Unable to load dashboard statistics",
      error: error.message
    });
  }
};

module.exports = { getDashboardStats };
