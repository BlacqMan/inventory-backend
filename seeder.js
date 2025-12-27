const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected for seeding ✅"))
  .catch((err) => console.error("MongoDB connection failed:", err));

// Sample products
const products = [
  { name: "Coffee", description: "Arabica ground coffee 250g", price: 12.99, quantity: 30, category: "Beverages" },
  { name: "Sugar", description: "500g pack", price: 5.5, quantity: 50, category: "Food" },
  { name: "Notebook", description: "200 pages ruled", price: 3.99, quantity: 100, category: "Stationery" },
  { name: "Pen", description: "Blue ink ballpoint", price: 1.5, quantity: 200, category: "Stationery" },
  { name: "Water Bottle", description: "1L BPA-free", price: 7.99, quantity: 75, category: "Beverages" },
  { name: "Tea", description: "Green tea 100g", price: 6.5, quantity: 40, category: "Beverages" },
  { name: "Bread", description: "Whole wheat loaf", price: 2.99, quantity: 60, category: "Food" },
  { name: "Milk", description: "1L pasteurized", price: 3.25, quantity: 80, category: "Food" },
  { name: "Chocolate", description: "Dark chocolate 100g", price: 4.5, quantity: 90, category: "Food" },
  { name: "Stapler", description: "Standard office stapler", price: 8.99, quantity: 25, category: "Stationery" }
];

// Delete existing products and insert new ones
const seedProducts = async () => {
  try {
    await Product.deleteMany(); // Remove old data
    const inserted = await Product.insertMany(products);
    console.log("Products seeded successfully ✅");
    console.log(inserted);
    process.exit();
  } catch (error) {
    console.error("Error seeding products:", error);
    process.exit(1);
  }
};

seedProducts();
