
const express = require("express");
const router = express.Router();

const {
  getStockHistory
} = require("../controllers/historyController");

router.get("/", getStockHistory);

module.exports = router;
