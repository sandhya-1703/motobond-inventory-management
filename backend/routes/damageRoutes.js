
const express = require("express");
const router = express.Router();

const {
  markDamaged
} = require("../controllers/damageController");

router.post("/", markDamaged);

module.exports = router;
