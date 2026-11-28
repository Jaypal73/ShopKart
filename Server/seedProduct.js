const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./Data/products");

const seedProducts = async () => {
  try {
    await connectDB();

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log("Products added to MongoDB successfully!");

    process.exit();
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedProducts();