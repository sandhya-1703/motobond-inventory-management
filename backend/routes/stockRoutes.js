
const express = require("express");
const router = express.Router();

const { receiveStock } = require("../controllers/stockController");

router.post("/receive", receiveStock);

module.exports = router;
