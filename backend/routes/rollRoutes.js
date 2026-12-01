
const express = require("express");
const router = express.Router();

const { getRolls } = require("../controllers/rollController");

router.get("/", getRolls);

module.exports = router;
