

import jwt from "jsonwebtoken";

const authUser = async (req, res, next) => {
  try {
    // ⭐ read Authorization header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.json({
        success: false,
        message: "Not Authorized. Please login again.",
      });
    }

    // Extract token from "Bearer TOKEN"
    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Save userId in request
    req.userId = decoded.id;

    next();
  } catch (error) {
    return res.json({
      success: false,
      message: "Invalid Token",
    });
  }
};

export default authUser;

