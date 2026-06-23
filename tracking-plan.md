# Revenue Metrics Tracking Plan

## 1. Total Revenue
Definition:
Sum of all successful payments.

Formula:
SUM(payment_amount)

Example:
₹500 + ₹1000 + ₹2000 = ₹3500

---

## 2. Successful Transactions
Definition:
Count of payments completed successfully.

Formula:
COUNT(status='success')

---

## 3. Failed Transactions
Definition:
Count of payments that failed.

Formula:
COUNT(status='failed')

---

## 4. Payment Success Rate
Definition:
Percentage of successful transactions.

Formula:
(Successful Transactions / Total Transactions) × 100

---

## 5. Average Transaction Value (ATV)
Definition:
Average revenue generated per successful transaction.

Formula:
Total Revenue / Successful Transactions

---

## 6. Refund Amount
Definition:
Total money refunded.

Formula:
SUM(refund_amount)

---

## 7. Net Revenue
Definition:
Revenue after refunds.

Formula:
Total Revenue - Refund Amount