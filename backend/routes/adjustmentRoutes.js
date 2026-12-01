
const express = require("express");
const router = express.Router();

const { adjustStock } = require("../controllers/adjustmentController");

router.post("/", adjustStock);

module.exports = router;
