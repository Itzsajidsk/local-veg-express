const express = require('express');
const {
  createPaymentIntent,
  createSubscriptionPayment,
  cancelSubscription
} = require('../controllers/payments');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.use(protect);

router.post('/create-payment-intent', createPaymentIntent);
router.post('/create-subscription', createSubscriptionPayment);
router.post('/cancel-subscription', cancelSubscription);

module.exports = router;