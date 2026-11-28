
const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");
const products = require("./Data/products");

const seedProducts = async () => {
  try {
    await connectDB();

    const operations = products.map((product) => ({
      updateOne: {
        filter: { id: product.id },
        update: { $set: product },
        upsert: true
      }
    }));

    await Product.bulkWrite(operations);

    console.log("Products updated successfully!");

    await mongoose.connection.close();
  } catch (error) {
    console.error("Seeding Error:", error.message);
    await mongoose.connection.close();
    process.exit(1);
  }
};

seedProducts();
