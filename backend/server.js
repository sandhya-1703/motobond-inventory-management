
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const productRoutes = require("./routes/productRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const stockRoutes = require("./routes/stockRoutes");
const cutRoutes = require("./routes/cutRoutes");
const rollRoutes = require("./routes/rollRoutes");
const historyRoutes = require("./routes/historyRoutes");
const damageRoutes = require("./routes/damageRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const adjustmentRoutes = require("./routes/adjustmentRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Motobond Industries Inventory API is running"
  });
});

// API routes
app.use("/api/products", productRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/stock", stockRoutes);
app.use("/api/cuts", cutRoutes);
app.use("/api/rolls", rollRoutes);
app.use("/api/history", historyRoutes);
app.use("/api/damage", damageRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/adjustments", adjustmentRoutes);

// Handle unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found"
  });
});

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected successfully");

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  });
