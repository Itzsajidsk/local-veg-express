const mongoose = require('mongoose');

const subscriptionItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1']
  }
});

const subscriptionSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  planName: {
    type: String,
    required: [true, 'Please provide a plan name'],
    enum: [
      'Weekly Basics Box',
      'Family Box',
      'Organic Premium Box',
      'Custom Box'
    ]
  },
  items: [subscriptionItemSchema],
  frequency: {
    type: String,
    required: true,
    enum: ['weekly', 'bi-weekly', 'monthly']
  },
  nextDeliveryDate: {
    type: Date,
    required: true
  },
  deliveryAddress: {
    street: {
      type: String,
      required: true
    },
    city: {
      type: String,
      required: true
    },
    state: {
      type: String,
      required: true
    },
    zipCode: {
      type: String,
      required: true
    }
  },
  deliverySlot: {
    time: {
      type: String,
      required: true,
      enum: [
        '8 AM - 10 AM',
        '10 AM - 12 PM',
        '2 PM - 4 PM',
        '4 PM - 6 PM'
      ]
    }
  },
  isActive: {
    type: Boolean,
    default: true
  },
  totalAmount: {
    type: Number,
    required: true
  },
  stripeSubscriptionId: {
    type: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Add index for faster querying
subscriptionSchema.index({ user: 1, isActive: 1 });

module.exports = mongoose.model('Subscription', subscriptionSchema);