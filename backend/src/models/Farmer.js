const mongoose = require('mongoose');

const farmerSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please provide a valid email'
    ]
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot be more than 500 characters']
  },
  location: {
    type: String,
    required: [true, 'Please provide a location']
  },
  profileImage: {
    type: String,
    default: 'default-farmer.jpg'
  },
  products: [{
    type: mongoose.Schema.ObjectId,
    ref: 'Product'
  }],
  rating: {
    type: Number,
    min: [1, 'Rating must be at least 1'],
    max: [5, 'Rating cannot be more than 5']
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  active: {
    type: Boolean,
    default: true,
    select: false
  }
});

// Cascade delete products when a farmer is deleted
farmerSchema.pre('remove', async function(next) {
  await this.model('Product').deleteMany({ farmer: this._id });
  next();
});

module.exports = mongoose.model('Farmer', farmerSchema);