const mongoose = require('mongoose');
const Product = require('./models/product.model');

// MongoDB connection string
const MONGODB_URI = 'mongodb://localhost:27017/techgadgets_db';

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✓ MongoDB connected successfully');
  } catch (error) {
    console.error('✗ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

// Test malformed product with validation errors
const testMalformedProduct = async () => {
  console.log('\n--- Testing Malformed Product Document ---\n');

  // Create a product instance with validation violations:
  // 1. Missing 'name' field (required: true)
  // 2. Negative price (min: 0)
  const malformedProduct = new Product({
    price: -50,
    category: 'Electronics',
    SKU: 'INVALID123'
  });

  try {
    console.log('Attempting to validate malformed product...\n');
    await malformedProduct.validate();
    console.log('✓ Product validation passed');
  } catch (error) {
    console.log('✗ Validation errors caught:\n');
    
    // Log detailed validation errors
    if (error.errors) {
      Object.keys(error.errors).forEach((field) => {
        const fieldError = error.errors[field];
        console.log(`  Field: ${field}`);
        console.log(`  Error: ${fieldError.message}`);
        console.log(`  Value: ${fieldError.value}\n`);
      });
    } else {
      console.log(`  ${error.message}\n`);
    }
  }
};

// Test creating a valid product
const testCreateValidProduct = async () => {
  console.log('--- Testing Valid Product Creation ---\n');

  try {
    const validProduct = new Product({
      name: 'Wireless Headphones',
      description: 'Premium noise-cancelling wireless headphones',
      price: 199.99,
      category: 'Wearables',
      inStock: true,
      SKU: 'WH12345'
    });

    const savedProduct = await validProduct.save();
    console.log('✓ Valid product created and saved successfully\n');
    console.log('Product details:');
    console.log(`  ID: ${savedProduct._id}`);
    console.log(`  Name: ${savedProduct.name}`);
    console.log(`  Price: $${savedProduct.price}`);
    console.log(`  Category: ${savedProduct.category}`);
    console.log(`  SKU: ${savedProduct.SKU}`);
    console.log(`  Created At: ${savedProduct.createdAt}\n`);

    return savedProduct;
  } catch (error) {
    console.error('✗ Error creating valid product:', error.message);
    return null;
  }
};

// Main function to run tests
const main = async () => {
  await connectDB();

  console.log('\n========== Product Model Testing ==========\n');

  // Test malformed product with validation errors
  await testMalformedProduct();

  // Test creating a valid product
  await testCreateValidProduct();

  // Gracefully disconnect from MongoDB
  console.log('========== Disconnecting from MongoDB ==========\n');
  await mongoose.disconnect();
  console.log('✓ MongoDB disconnected successfully\n');
};

// Run the main function
if (require.main === module) {
  main().catch(console.error);
}

module.exports = { connectDB, Product };
