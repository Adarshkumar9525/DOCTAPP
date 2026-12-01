// ==========================================
// Doctor Authentication Middleware (authDoctor.js)
// ==========================================

import jwt from "jsonwebtoken";

/**
 * Authentication Middleware for Doctor Panel endpoints.
 * 1. Validates presence of Bearer JWT token in Authorization header.
 * 2. Verifies token validity using JWT_SECRET.
 * 3. Attaches decoded doctor `docId` to Express request object (`req.docId`).
 */
const authDoctor = async (req, res, next) => {
  try {
    // Extract Authorization header
    const authHeader = req.headers.authorization;

    // Reject request if header is absent or invalid format
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.json({
        success: false,
        message: "Doctor not authorized",
      });
    }

    // Extract raw JWT token string
    const token = authHeader.split(" ")[1];

    // Verify token using application secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach decoded doctor ID to request object for doctor controllers
    req.docId = decoded.id;

    // Handover execution to next handler
    next();
  } catch (error) {
    return res.json({
      success: false,
      message: "Invalid Doctor Token",
    });
  }
};

export default authDoctor;
