// App entry point
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import healthRoutes from './routes/healthRoutes.js';
import { errorMiddleware, notFoundHandler } from './middleware/errorMiddleware.js';

const app = express();

// JSON body parser
app.use(express.json());

// CORS configuration
app.use(cors());

// Mount health routes
app.use('/api/health', healthRoutes);

// 404 handler: must be after all other routes
app.use(notFoundHandler);

// Centralized error middleware: must be after 404 handler
app.use(errorMiddleware);

// Export app for testing / other entry points
export default app;

// Start function: connects to MongoDB then listens on configured port
const start = async () => {
  try {
    await connectDB();
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`TaskFlow server running on port ${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
};

export { start };