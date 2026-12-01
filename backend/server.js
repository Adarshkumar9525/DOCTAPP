// ==========================================
// DoctApp Backend Main Entry Point (server.js)
// ==========================================

import express from 'express';
import cors from 'cors';
import 'dotenv/config'; // Automatically loads environment variables from .env file
import path from 'path';
import { fileURLToPath } from 'url';

// Import Configuration Files
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';

// Import Route Handlers
import adminRouter from './routes/adminRouter.js';
import doctorRouter from "./routes/doctorRouter.js";
import userRouter from './routes/userRouter.js';
import aiRouter from './routes/aiRoutes.js';

// Construct __filename and __dirname equivalent for ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Initialize Express Application
const app = express();
const port = process.env.PORT || 4000;

// Initialize Database Connection and Cloudinary Media Service
connectDB();
connectCloudinary();

// ------------------------------------------
// Core Middlewares Configuration
// ------------------------------------------

// Middleware to parse incoming JSON payloads in request body
app.use(express.json());

// Middleware to enable Cross-Origin Resource Sharing (CORS)
app.use(cors());

// ------------------------------------------
// API Route Handlers Mounting
// ------------------------------------------
app.use('/api/admin', adminRouter);   // Admin routes (/api/admin/...)
app.use('/api/doctor', doctorRouter); // Doctor routes (/api/doctor/...)
app.use('/api/user', userRouter);     // User routes (/api/user/...)
app.use('/api/ai', aiRouter);         // AI Symptom Checker routes (/api/ai/...)

// Root Health Check Route to test backend server status
app.get('/api-status', (req, res) => {
  res.send('API is working smoothly...');
});

// ------------------------------------------
// Static Files & Single Page App (SPA) Serving
// ------------------------------------------
const frontendDistPath = path.join(__dirname, '../frontend/dist');
const adminDistPath = path.join(__dirname, '../admin/dist');

// Serve static assets from built frontend and admin dist folders
app.use(express.static(frontendDistPath));
app.use('/admin', express.static(adminDistPath));

// Catch-all Fallback Middleware for Client-Side Routing (SPA Support)
app.use((req, res) => {
  // Return 404 JSON for non-existing API endpoints
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ success: false, message: 'API Route Not Found' });
  }

  // Serve Admin SPA index.html for /admin routes
  if (req.originalUrl.startsWith('/admin') && path.extname(req.path) === '') {
    const adminIndexPath = path.join(adminDistPath, 'index.html');
    return res.sendFile(adminIndexPath, (err) => {
      if (err) {
        res.sendFile(path.join(frontendDistPath, 'index.html'), (frontErr) => {
          if (frontErr) res.send('API working...');
        });
      }
    });
  }

  // Serve Frontend SPA index.html for all other routes
  res.sendFile(path.join(frontendDistPath, 'index.html'), (err) => {
    if (err) {
      res.send('API working...');
    }
  });
});

// ------------------------------------------
// Start HTTP Server
// ------------------------------------------
app.listen(port, () => {
  console.log(`Server started successfully on port ${port}`);
});
