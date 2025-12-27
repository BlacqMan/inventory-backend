const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// @desc    Get all products
// @route   GET /api/products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @desc    Create a new product
// @route   POST /api/products
router.post("/", async (req, res) => {
  const { name, description, price, quantity, category } = req.body;

  try {
    const product = new Product({
      name,
      description,
      price,
      quantity,
      category,
    });
    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
