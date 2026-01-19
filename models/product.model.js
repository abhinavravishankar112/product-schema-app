const mongoose = require('mongoose');

// Define the Product schema
const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3
    },
    description: {
      type: String,
      minlength: 10
    },
    price: {
      type: Number,
      required: true,
      min: 0
    },
    category: {
      type: String,
      required: true,
      enum: ['Electronics', 'Home Appliances', 'Wearables', 'Accessories']
    },
    inStock: {
      type: Boolean,
      default: true
    },
    SKU: {
      type: String,
      required: true,
      unique: true,
      match: /^[A-Z0-9]{5,10}$/
    }
  },
  { timestamps: true }
);

// Create and export the Product model
const Product = mongoose.model('Product', productSchema);

module.exports = Product;
