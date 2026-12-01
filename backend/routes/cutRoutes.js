
const express = require("express");
const router = express.Router();

const { cutStock } = require("../controllers/cutController");

router.post("/", cutStock);

module.exports = router;
