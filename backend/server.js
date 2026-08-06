import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRouter.js';
import doctorRouter from "./routes/doctorRouter.js";
import userRouter from './routes/userRouter.js';
import aiRouter from './routes/aiRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log("JWT_SECRET =", process.env.JWT_SECRET);

const app = express();
const port = process.env.PORT || 4000;

// Connect Database and Cloudinary
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// API routes (Must take precedence over static/fallback routes)
app.use('/api/admin', adminRouter);
app.use('/api/doctor', doctorRouter);
app.use('/api/user', userRouter);
app.use('/api/ai', aiRouter);

// Root Health Check Route
app.get('/api-status', (req, res) => {
  res.send('API is working smoothly...');
});

// Serve Static Frontend / Admin assets if deployed as a unified Node service
const frontendDistPath = path.join(__dirname, '../frontend/dist');
const adminDistPath = path.join(__dirname, '../admin/dist');

app.use(express.static(frontendDistPath));
app.use('/admin', express.static(adminDistPath));

// Catch-all route for SPA - Redirects all non-API GET requests to index.html to fix 404 on page refresh
app.get('*', (req, res) => {
  // Ignore API calls that reached fallback
  if (req.originalUrl.startsWith('/api')) {
    return res.status(404).json({ success: false, message: 'API Route Not Found' });
  }

  // If request starts with /admin, serve admin index.html if available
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

  // Serve frontend index.html for all other routes
  res.sendFile(path.join(frontendDistPath, 'index.html'), (err) => {
    if (err) {
      res.send('API working...');
    }
  });
});

// Start server
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
