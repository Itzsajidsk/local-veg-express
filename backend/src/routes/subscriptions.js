const express = require('express');
const {
  createSubscription,
  getSubscriptions,
  getSubscription,
  updateSubscription,
  deleteSubscription
} = require('../controllers/subscriptions');
const { protect } = require('../middleware/auth');

const router = express.Router();

router
  .route('/')
  .get(protect, getSubscriptions)
  .post(protect, createSubscription);

router
  .route('/:id')
  .get(protect, getSubscription)
  .put(protect, updateSubscription)
  .delete(protect, deleteSubscription);

module.exports = router;