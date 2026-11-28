require("dotenv").config();
const express = require("express");
const app = express();
const Product = require("./models/Product");
const PORT = 5000;
const cors = require("cors");
const connectDB = require("./config/db");
const User = require("./models/User");
const bcrypt = require("bcryptjs");
const authMiddleware = require("./middleware/authMiddleware");
const Order = require("./models/order");




app.use(cors());
app.use(express.json());




app.get("/", (req, res) => {
    res.send("Welcome to ShopKart Backend!");
});





app.post("/api/auth/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check required fields
    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (existingUser) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create new user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword
    });

    res.status(201).json({
      message: "Signup successful",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});






const jwt = require("jsonwebtoken");

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});







app.get("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    const product = await Product.findOne({ id: productId });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});





app.get("/api/products", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});





app.put("/api/products/:id", async (req, res) => {
  try {
    const productId = Number(req.params.id);

    const product = await Product.findOneAndUpdate(
      { id: productId },
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    product.id = productId;

    await product.save();

    res.json({
      message: "Product updated successfully",
      product
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});






// POST API - Add New Product
app.post("/api/products", async (req, res) => {
  try {
    const newProduct = await Product.create(req.body);

    res.status(201).json({
      message: "Product added successfully",
      product: newProduct
    });

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});







app.delete("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);

    const product = products.find((p) => p.id === productId);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const updatedProducts = products.filter(
        (p) => p.id !== productId
    );

    products.length = 0;
    products.push(...updatedProducts);

    res.json({
        message: "Product deleted successfully",
        product: product
    });
});






app.get("/api/auth/profile", authMiddleware, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId)
      .select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile accessed successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});





app.put("/api/auth/profile", authMiddleware, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        message: "Name is required"
      });
    }

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { name: name.trim() },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    res.status(200).json({
      message: "Profile updated successfully!",
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});





// POST API - Place New Order
app.post("/api/orders", authMiddleware, async (req, res) => {
  try {
    const { products } = req.body;

    // Check whether cart is empty
    if (!Array.isArray(products) || products.length === 0) {
      return res.status(400).json({
        message: "Cart is empty"
      });
    }

    const orderProducts = [];
    let totalPrice = 0;

    // Get actual product details from database
    for (const item of products) {
      const productId = Number(item.id);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: "Invalid product or quantity"
        });
      }

      const product = await Product.findOne({ id: productId });

      if (!product) {
        return res.status(404).json({
          message: `Product ${productId} not found`
        });
      }

      orderProducts.push({
        productId: String(product.id),
        name: product.name,
        price: product.price,
        quantity,
        size: item.size || null
      });

      totalPrice += product.price * quantity;
    }

    // Save order in MongoDB
    const order = await Order.create({
      userId: req.user.userId,
      products: orderProducts,
      totalPrice
    });

    res.status(201).json({
      message: "Order placed successfully!",
      order
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});




// GET API - Get Logged-in User's Orders
app.get("/api/orders/my-orders", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.userId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Orders fetched successfully!",
      orders
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
});








connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
});