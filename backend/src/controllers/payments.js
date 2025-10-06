const stripe = require('../utils/stripe');
const Order = require('../models/Order');
const Subscription = require('../models/Subscription');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Create payment intent for order
// @route   POST /api/v1/payments/create-payment-intent
// @access  Private
exports.createPaymentIntent = async (req, res, next) => {
  try {
    const { orderId } = req.body;

    const order = await Order.findById(orderId);
    if (!order) {
      return next(new ErrorResponse('Order not found', 404));
    }

    // Check if user owns this order
    if (order.user.toString() !== req.user.id) {
      return next(new ErrorResponse('Not authorized', 401));
    }

    // Create payment intent
    const paymentIntent = await stripe.createPaymentIntent(order.totalAmount);

    // Update order with payment intent ID
    order.paymentId = paymentIntent.id;
    await order.save();

    res.status(200).json({
      success: true,
      clientSecret: paymentIntent.client_secret
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Create subscription
// @route   POST /api/v1/payments/create-subscription
// @access  Private
exports.createSubscriptionPayment = async (req, res, next) => {
  try {
    const { subscriptionId, paymentMethodId } = req.body;

    const subscription = await Subscription.findById(subscriptionId);
    if (!subscription) {
      return next(new ErrorResponse('Subscription not found', 404));
    }

    // Check if user owns this subscription
    if (subscription.user.toString() !== req.user.id) {
      return next(new ErrorResponse('Not authorized', 401));
    }

    // Get or create Stripe customer
    const customer = await stripe.createCustomer(req.user.email, req.user.name);

    // Add payment method to customer
    await stripe.addPaymentMethod(customer.id, paymentMethodId);

    // Create Stripe subscription
    const stripeSubscription = await stripe.createSubscription(
      customer.id,
      subscription.totalAmount,
      subscription.frequency
    );

    // Update subscription with Stripe subscription ID
    subscription.stripeSubscriptionId = stripeSubscription.id;
    await subscription.save();

    res.status(200).json({
      success: true,
      clientSecret: stripeSubscription.latest_invoice.payment_intent.client_secret
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Cancel subscription
// @route   POST /api/v1/payments/cancel-subscription
// @access  Private
exports.cancelSubscription = async (req, res, next) => {
  try {
    const { subscriptionId } = req.body;

    const subscription = await Subscription.findById(subscriptionId);
    if (!subscription) {
      return next(new ErrorResponse('Subscription not found', 404));
    }

    // Check if user owns this subscription
    if (subscription.user.toString() !== req.user.id) {
      return next(new ErrorResponse('Not authorized', 401));
    }

    // Cancel Stripe subscription
    if (subscription.stripeSubscriptionId) {
      await stripe.cancelSubscription(subscription.stripeSubscriptionId);
    }

    // Update subscription status
    subscription.isActive = false;
    await subscription.save();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};