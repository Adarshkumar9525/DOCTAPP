

// import jwt from "jsonwebtoken";



// const authAdmin = (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     // 1. Check header exists
//     if (!authHeader) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Authorization header missing" });
//     }

//     // 2. Extract token
//     const token = authHeader.split(" ")[1];
//     if (!token) {
//       return res
//         .status(401)
//         .json({ success: false, message: "Token missing or invalid format" });
//     }

//     // 3. Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // 4. Verify admin
//     if (decoded.email !== process.env.ADMIN_EMAIL) {
//       return res
//         .status(403)
//         .json({ success: false, message: "Not authorized as admin" });
//     }

//     req.admin = decoded;
//     next();
//   } catch (error) {
//     console.log("Admin Auth Error:", error.message);
//     return res
//       .status(401)
//       .json({ success: false, message: "Admin authentication failed" });
//   }
// };

// export default authAdmin;


import jwt from "jsonwebtoken";

const authAdmin = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        success: false,
        message: "Admin not authorized. Login again."
      });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ⭐ THIS IS THE REAL ADMIN CHECK
    if (decoded.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Not authorized as admin"
      });
    }

    req.adminId = decoded.id; // optional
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
