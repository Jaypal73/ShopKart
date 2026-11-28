const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    // 1. Authorization header se token lena
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied. Token missing."
      });
    }

    // 2. Bearer ke baad wala token nikalna
    const token = authHeader.split(" ")[1];

    // 3. Token verify karna
    console.log("Token received:", !!token);
    console.log("Secret loaded:", !!process.env.JWT_SECRET);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded user:", decoded);

    // 4. User ki information request mein attach karna
    req.user = decoded;

    // 5. Next middleware ya route par jaana
    next();

  } catch (error) {
    return res.status(401).json({
      message: "Invalid or expired token."
    });
  }
};

module.exports = authMiddleware;