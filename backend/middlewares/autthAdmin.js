// ==========================================
// Admin Authentication & Authorization Middleware (autthAdmin.js)
// ==========================================

import jwt from "jsonwebtoken";

/**
 * Authentication Middleware for Admin Panel endpoints.
 * 1. Checks for Authorization header formatted as "Bearer <token>".
 * 2. Verifies token and explicitly checks for `decoded.role === "admin"`.
 * 3. Prevents privilege escalation by non-admin users.
 */
const authAdmin = (req, res, next) => {
  try {
    // Extract Authorization header
    const authHeader = req.headers.authorization;

    // Return 401 Unauthorized if header missing or unformatted
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Admin not authorized. Login again."
      });
    }

    // Extract JWT token string
    const token = authHeader.split(" ")[1];

    // Verify token payload
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Explicit Role-Based Authorization Check
    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized as admin"
      });
    }

    // Attach admin identifier to request
    req.adminId = decoded.id;
    
    // Proceed to controller
    next();

  } catch (error) {
    console.log("Admin Auth Error:", error.message);
    return res.status(401).json({
      success: false,
      message: "Invalid Admin Token"
    });
  }
};

export default authAdmin;
