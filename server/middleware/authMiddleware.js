const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      console.log("Authenticated user ID:", null);
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    if (!token) {
      console.log("Authenticated user ID:", null);
      return res.status(401).json({
        message: "No token provided",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;

    console.log("Authenticated user ID:", req.user?.id || null);
    next();
  } catch (error) {
    console.log("Authenticated user ID:", null);
    return res.status(401).json({
      message: "Invalid Token",
    });
  }
};

module.exports = protect;