const Subscription = require('../models/Subscription');
const Product = require('../models/Product');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Create new subscription
// @route   POST /api/v1/subscriptions
// @access  Private
exports.createSubscription = async (req, res, next) => {
  try {
    req.body.user = req.user.id;

    // Verify products exist and calculate total
    let totalAmount = 0;
    for (let item of req.body.items) {
      const product = await Product.findById(item.product);
      if (!product) {
        return next(
          new ErrorResponse(`Product not found with id of ${item.product}`, 404)
        );
      }
      totalAmount += product.price * item.quantity;
    }

    req.body.totalAmount = totalAmount;

    const subscription = await Subscription.create(req.body);

    res.status(201).json({
      success: true,
      data: subscription
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all subscriptions
// @route   GET /api/v1/subscriptions
// @access  Private
exports.getSubscriptions = async (req, res, next) => {
  try {
    const subscriptions = await Subscription.find({ user: req.user.id })
      .populate('items.product', 'name price');

    res.status(200).json({
      success: true,
      count: subscriptions.length,
      data: subscriptions
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get single subscription
// @route   GET /api/v1/subscriptions/:id
// @access  Private
exports.getSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id)
      .populate('items.product', 'name price');

    if (!subscription) {
      return next(
        new ErrorResponse(`Subscription not found with id of ${req.params.id}`, 404)
      );
    }

    // Make sure user owns subscription
    if (subscription.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(
        new ErrorResponse(
          `User ${req.user.id} is not authorized to view this subscription`,
          401
        )
      );
    }

    res.status(200).json({
      success: true,
      data: subscription
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Update subscription
// @route   PUT /api/v1/subscriptions/:id
// @access  Private
exports.updateSubscription = async (req, res, next) => {
  try {
    let subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return next(
        new ErrorResponse(`Subscription not found with id of ${req.params.id}`, 404)
      );
    }

    // Make sure user owns subscription
    if (subscription.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(
        new ErrorResponse(
          `User ${req.user.id} is not authorized to update this subscription`,
          401
        )
      );
    }

    // If updating items, recalculate total
    if (req.body.items) {
      let totalAmount = 0;
      for (let item of req.body.items) {
        const product = await Product.findById(item.product);
        if (!product) {
          return next(
            new ErrorResponse(`Product not found with id of ${item.product}`, 404)
          );
        }
        totalAmount += product.price * item.quantity;
      }
      req.body.totalAmount = totalAmount;
    }

    subscription = await Subscription.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      data: subscription
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Delete subscription
// @route   DELETE /api/v1/subscriptions/:id
// @access  Private
exports.deleteSubscription = async (req, res, next) => {
  try {
    const subscription = await Subscription.findById(req.params.id);

    if (!subscription) {
      return next(
        new ErrorResponse(`Subscription not found with id of ${req.params.id}`, 404)
      );
    }

    // Make sure user owns subscription
    if (subscription.user.toString() !== req.user.id && req.user.role !== 'admin') {
      return next(
        new ErrorResponse(
          `User ${req.user.id} is not authorized to delete this subscription`,
          401
        )
      );
    }

    await subscription.remove();

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (err) {
    next(err);
  }
};