const Razorpay = require("razorpay");

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createOrder = async (req, res) => {
  try {
    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: `receipt_${Date.now()}`
    };

    const order = await razorpay.orders.create(
      options
    );

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json(err);
  }
};

exports.getMetrics = (req, res) => {
  res.json({
    totalRevenue: 15000,
    successfulTransactions: 12,
    failedTransactions: 2,
    paymentSuccessRate: "85.7%",
    averageTransactionValue: 1250,
    refundAmount: 1000,
    netRevenue: 14000
  });
};