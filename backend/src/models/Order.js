const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.ObjectId,
    ref: 'Product',
    required: true
  },
  name: {
    type: String,
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Quantity must be at least 1']
  },
  price: {
    type: Number,
    required: true
  }
});

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  items: [orderItemSchema],
  totalAmount: {
    type: Number,
    required: true,
    min: [0, 'Total amount cannot be negative']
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
    date: {
      type: Date,
      required: true
    },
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
  status: {
    type: String,
    enum: ['pending', 'processing', 'out-for-delivery', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed'],
    default: 'pending'
  },
  paymentId: {
    type: String
  },
  orderDate: {
    type: Date,
    default: Date.now
  }
});

// Add index for faster querying
orderSchema.index({ user: 1, orderDate: -1 });

module.exports = mongoose.model('Order', orderSchema);