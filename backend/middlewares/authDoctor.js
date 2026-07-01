// import jwt from "jsonwebtoken";

// const authDoctor = async (req, res, next) => {
//   try {
//     const authHeader = req.headers.authorization;

//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.json({
//         success: false,
//         message: "Doctor not authorized",
//       });
//     }

//     const token = authHeader.split(" ")[1];
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     req.docId = decoded.id; // ⭐ doctor id

//     next();
//   } catch (error) {
//     return res.json({
//       success: false,
//       message: "Invalid Doctor Token",
//     });
//   }
// };

// export default authDoctor;

import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // header check
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.json({
        success: false,
        message: "Doctor not authorized",
      });
    }

    // token extract
    const token = authHeader.split(" ")[1];

    // token verify
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ⭐ doctor id attach to request
    req.docId = decoded.id;

    next();
  } catch (error) {
    return res.json({
      success: false,
      message: "Invalid Doctor Token",
    });
  }
};

export default authDoctor;
