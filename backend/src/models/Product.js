const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a product name'],
    trim: true,
    maxlength: [100, 'Product name cannot exceed 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide a product description'],
    maxlength: [1000, 'Description cannot exceed 1000 characters']
  },
  images: [{
    type: String,
    required: [true, 'Please provide at least one product image']
  }],
  price: {
    type: Number,
    required: [true, 'Please provide a price per unit'],
    min: [0, 'Price cannot be negative']
  },
  unit: {
    type: String,
    required: [true, 'Please specify the unit'],
    enum: ['lb', 'kg', 'bunch', 'piece', 'dozen']
  },
  category: {
    type: String,
    required: [true, 'Please specify the category'],
    enum: [
      'Leafy Green',
      'Root Vegetable',
      'Cruciferous',
      'Allium',
      'Nightshade',
      'Gourd',
      'Legume',
      'Other'
    ]
  },
  stock: {
    type: Number,
    required: [true, 'Please provide stock quantity'],
    min: [0, 'Stock cannot be negative']
  },
  isOrganic: {
    type: Boolean,
    default: false
  },
  isSeasonal: {
    type: Boolean,
    default: false
  },
  farmer: {
    type: mongoose.Schema.ObjectId,
    ref: 'Farmer',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Add index for search optimization
productSchema.index({ name: 'text', description: 'text' });

module.exports = mongoose.model('Product', productSchema);