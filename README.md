# Payment Design & Gateway Setup

## Overview

Payment Design & Gateway Setup is a backend service built using Node.js and Express to demonstrate payment infrastructure concepts, including revenue metric tracking, webhook handling, payment gateway integration in test mode, and secure secret management.

The project is designed as part of the Placemux Phase 2 Industry Immersion Task and provides a demoable payment-grade backend environment.

---

## Features

* Revenue Metrics Tracking
* Payment Gateway Integration (Razorpay Test Mode)
* Webhook Endpoint for Payment Events
* Secure Environment Variable Management
* REST APIs for Payment Operations
* Logging and Monitoring using Morgan
* Render Deployment Support
* Docker Configuration Included

---

## Revenue Metrics Defined

### 1. Total Revenue

Sum of all successful payments.

Formula:
Total Revenue = SUM(Payment Amount)

### 2. Successful Transactions

Count of completed payments.

Formula:
Successful Transactions = COUNT(Status = Success)

### 3. Failed Transactions

Count of failed payment attempts.

Formula:
Failed Transactions = COUNT(Status = Failed)

### 4. Payment Success Rate

Percentage of successful transactions.

Formula:
(Successful Transactions / Total Transactions) × 100

### 5. Average Transaction Value (ATV)

Average revenue per successful transaction.

Formula:
Total Revenue / Successful Transactions

### 6. Refund Amount

Total amount refunded to customers.

Formula:
SUM(Refund Amount)

### 7. Net Revenue

Revenue after deducting refunds.

Formula:
Total Revenue − Refund Amount

---

## Project Structure

payment-design-gateway/

├── config/

├── controllers/

├── middleware/

├── models/

├── routes/

├── services/

├── package.json

├── package-lock.json

├── server.js

├── tracking-plan.md

├── Dockerfile

├── .gitignore

└── README.md

---

## Technologies Used

* Node.js
* Express.js
* Razorpay (Test Mode)
* SQLite
* Morgan
* Dotenv
* CORS
* Docker
* Render

---

## Installation

### Clone Repository

git clone https://github.com/gokulakb/payment-design-gateway.git

cd payment-design-gateway

### Install Dependencies

npm install

---

## Environment Variables

Create a `.env` file:

PORT=10000

RAZORPAY_KEY_ID=rzp_test_xxxxxxxxx

RAZORPAY_KEY_SECRET=your_test_secret

WEBHOOK_SECRET=placemux_webhook_secret

---

## Run Locally

npm start

or

npm run dev

Server:

http://localhost:10000

---

## API Endpoints

### Health Check

GET /

Response:

{
"message": "Placemux Payments Service Running"
}

---

### Revenue Metrics

GET /api/payments/metrics

Response:

{
"totalRevenue": 15000,
"successfulTransactions": 12,
"failedTransactions": 2,
"paymentSuccessRate": "85.7%",
"averageTransactionValue": 1250,
"refundAmount": 1000,
"netRevenue": 14000
}

---

### Create Payment Order

POST /api/payments/create-order

Request:

{
"amount": 1000
}

---

### Webhook Endpoint

POST /api/webhook

Request:

{
"event": "payment.captured",
"amount": 1000
}

Response:

{
"success": true,
"message": "Webhook processed"
}

---

## Deployment

### Live URL

https://payment-design-gateway.onrender.com

### GitHub Repository

https://github.com/gokulakb/payment-design-gateway

---

## Task Deliverables Completed

* Revenue Metrics Defined and Documented
* Payment Gateway Setup in Test Mode
* Webhook Endpoint Live
* Secure Secret Management
* Logging and Monitoring Enabled
* End-to-End Deployment on Render
* Demoable Payment Infrastructure

---

## Conclusion

This project demonstrates the implementation of a payment-ready backend infrastructure with revenue tracking, webhook processing, secure secret handling, and cloud deployment. It provides a strong foundation for integrating real-world payment systems and payment analytics in production applications.
