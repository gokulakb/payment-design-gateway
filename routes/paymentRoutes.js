const express = require("express");
const router = express.Router();
const {
  createOrder,
  getMetrics
} = require("../controllers/paymentController");

router.post("/create-order", createOrder);
router.get("/metrics", getMetrics);

module.exports = router;