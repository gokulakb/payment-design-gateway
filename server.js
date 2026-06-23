require("dotenv").config();

const express = require("express");
const cors = require("cors");
const morgan = require("morgan");

const paymentRoutes = require("./routes/paymentRoutes");
const webhookRoutes = require("./routes/webhookRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/payments", paymentRoutes);
app.use("/api/webhook", webhookRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "Placemux Payments Service Running"
  });
});

app.listen(process.env.PORT || 10000, () => {
  console.log(
    `Server running on ${process.env.PORT}`
  );
});