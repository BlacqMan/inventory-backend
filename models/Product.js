const mongoose = require("mongoose");

// Define the Product schema
const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Please add a product name"],
    },
    description: {
      type: String,
    },
    price: {
      type: Number,
      required: [true, "Please add a product price"],
      default: 0,
    },
    quantity: {
      type: Number,
      required: [true, "Please add a quantity"],
      default: 0,
    },
    category: {
      type: String,
      required: [true, "Please add a category"],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
