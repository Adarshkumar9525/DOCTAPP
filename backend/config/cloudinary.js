// ==========================================
// Cloudinary Media Service Configuration (cloudinary.js)
// ==========================================

import { v2 as cloudinary } from 'cloudinary';

/**
 * Initializes Cloudinary SDK with API credentials from environment variables.
 * Used for cloud image uploads (e.g., doctor and user profile pictures).
 */
const connectCloudinary = () => {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,       // Cloudinary account name
    api_key: process.env.CLOUDINARY_API_KEY,         // Cloudinary API Key
    api_secret: process.env.CLOUDINARY_API_SECRET     // Cloudinary Secret Key
  });
};

export default connectCloudinary;
