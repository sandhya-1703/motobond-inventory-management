
const express = require("express");
const router = express.Router();

const {
  getVendors,
  createVendor,
  updateVendor,
  deactivateVendor
} = require("../controllers/vendorController");

router.get("/", getVendors);
router.post("/", createVendor);
router.put("/:id", updateVendor);
router.patch("/:id/deactivate", deactivateVendor);

module.exports = router;
