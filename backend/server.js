import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import adminRouter from './routes/adminRouter.js';
import doctorRouter from "./routes/doctorRouter.js";
import userRouter from './routes/userRouter.js';
import aiRouter from './routes/aiRoutes.js';

console.log("JWT_SECRET =", process.env.JWT_SECRET);

const app = express();
const port = process.env.PORT || 4000;

// Connect Database and Cloudinary
connectDB();
connectCloudinary();

// Middlewares
app.use(express.json());
app.use(cors());

// API routes
app.use('/api/admin', adminRouter);
app.use('/api/doctor', doctorRouter);
app.use('/api/user', userRouter);
app.use('/api/ai', aiRouter);

// Root route
app.get('/', (req, res) => {
  res.send('API working...');
});

// Start server
app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
