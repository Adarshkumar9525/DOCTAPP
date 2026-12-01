// ==========================================
// Multer Storage Middleware Configuration (multer.js)
// ==========================================

import multer from 'multer';
import path from 'path';

/**
 * Disk Storage strategy configuration for Multer.
 * Temporarily saves uploaded image files to local 'uploads' directory before Cloudinary processing.
 */
const storage = multer.diskStorage({
  // Specify destination directory for uploaded files
  destination: function (req, file, callback) {
    callback(null, path.join(process.cwd(), "uploads")); 
  },

  // Generate unique filename using timestamp + random integer + original name
  filename: function (req, file, callback) {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    callback(null, uniqueSuffix + "-" + file.originalname);
  }
});

// Initialize Multer upload instance
const upload = multer({ storage });

export default upload;
