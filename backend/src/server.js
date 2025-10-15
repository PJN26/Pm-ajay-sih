import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';

// Import routes
import authRoutes from './routes/auth.js';
import agencyRoutes from './routes/agencies.js';
import projectRoutes from './routes/projects.js';
import fundFlowRoutes from './routes/fundFlows.js';
import userRoutes from './routes/users.js';
import dashboardRoutes from './routes/dashboard.js';
import communicationRoutes from './routes/communication.js';
import auditRoutes from './routes/audit.js';

// Import middleware
import { errorHandler, notFound } from './middleware/errorHandler.js';

// Import database
import { connectDB } from './config/database.js';

// Load environment variables
dotenv.config();

// Initialize express app
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration - support multiple origins
const allowedOrigins = (process.env.CORS_ORIGIN || 'http://localhost:3000').split(',');
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Health check endpoint
app.get('/health', async (req, res) => {
  try {
    const mongoose = (await import('./config/database.js')).default;
    const isConnected = mongoose.connection.readyState === 1;
    
    res.status(isConnected ? 200 : 503).json({
      success: isConnected,
      message: isConnected ? 'Server is healthy' : 'Server is unhealthy',
      timestamp: new Date().toISOString(),
      database: isConnected ? 'connected' : 'disconnected'
    });
  } catch (error) {
    res.status(503).json({
      success: false,
      message: 'Server is unhealthy',
      database: 'disconnected',
      error: error.message
    });
  }
});

// Welcome route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to PM-AJAY CONNECT API',
    version: '1.0.0',
    documentation: '/api-docs',
    endpoints: {
      auth: '/api/auth',
      agencies: '/api/agencies',
      projects: '/api/projects',
      fundFlows: '/api/fund-flows',
      users: '/api/users',
      dashboard: '/api/dashboard',
      communication: '/api/communication',
      audit: '/api/audit'
    }
  });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/agencies', agencyRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/fund-flows', fundFlowRoutes);
app.use('/api/users', userRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/communication', communicationRoutes);
app.use('/api/audit', auditRoutes);

// Error handling
app.use(notFound);
app.use(errorHandler);

// Connect to MongoDB and start server
const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || 'localhost';

const startServer = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log('╔════════════════════════════════════════════════════════╗');
      console.log('║         PM-AJAY CONNECT - Backend API Server          ║');
      console.log('╚════════════════════════════════════════════════════════╝');
      console.log(`\n🚀 Server running on http://${HOST}:${PORT}`);
      console.log(`📊 Environment: ${process.env.NODE_ENV || 'development'}`);
      console.log(`🔗 API Base URL: http://${HOST}:${PORT}/api`);
      console.log(`💚 Health Check: http://${HOST}:${PORT}/health`);
      console.log('\n✅ Server started successfully!\n');
    });

    // Keep the server alive
    server.on('error', (err) => {
      console.error('❌ Server error:', err);
    });

    return server;
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
};

startServer().catch(err => {
  console.error('❌ Failed to start server:', err);
  console.error('Stack:', err.stack);
  process.exit(1);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('❌ Unhandled Promise Rejection:', err);
  console.error('Stack:', err.stack);
  // Don't exit immediately - let's see the error first
  // process.exit(1);
});

// Handle uncaught exceptions
process.on('uncaughtException', (err) => {
  console.error('❌ Uncaught Exception:', err);
  console.error('Stack:', err.stack);
  // Don't exit immediately - let's see the error first
  // process.exit(1);
});

export default app;
