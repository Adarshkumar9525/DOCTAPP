// ==========================================
// Patient Authentication Middleware (authUser.js)
// ==========================================

import jwt from "jsonwebtoken";

/**
 * Authentication Middleware for Patient / User endpoints.
 * 1. Checks for Authorization header formatted as "Bearer <token>".
 * 2. Verifies JWT token signature using JWT_SECRET.
 * 3. Attaches decoded patient `userId` to Express request object (`req.userId`).
 */
const authUser = async (req, res, next) => {
  try {
    // Extract Authorization header from incoming HTTP request
    const authHeader = req.headers.authorization;

    // Reject request if header is missing or improperly formatted
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.json({
        success: false,
        message: "Not Authorized. Please login again.",
      });
    }

    // Extract JWT token string after "Bearer "
    const token = authHeader.split(" ")[1];

    // Verify token validity and secret signature
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded user ID to request object for downstream controllers
    req.userId = decoded.id;

    // Proceed to next middleware or controller
    next();
  } catch (error) {
    // Token expired or tampered
    return res.json({
      success: false,
      message: "Invalid Token",
    });
  }
};

export default authUser;
