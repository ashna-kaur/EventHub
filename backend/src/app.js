import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoSanitize from 'express-mongo-sanitize';
import xss from 'xss-clean';
import hpp from 'hpp';
import rateLimit from 'express-rate-limit';
import { errorHandler } from './middlewares/errorHandler.js';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Security Middlewares
app.use(express.json()); // Body parser, reading data into req.body
app.use(express.urlencoded({ extended: true })); // URL-encoded body parser
app.use(cors()); // Enable CORS
app.use(helmet()); // Set security HTTP headers
app.use(mongoSanitize()); // Sanitize NoSQL injection
app.use(xss()); // Prevent XSS attacks
app.use(hpp()); // Prevent HTTP Parameter Pollution

// Serve Socket.IO client library statically
app.use('/socket.io', express.static(path.join(__dirname, '../node_modules/socket.io/client-dist')));

// Serve static files from frontend/public
app.use(express.static(path.join(__dirname, "../../frontend/public")));

// Rate limiting to prevent brute-force attacks
const limiter = rateLimit({
    max: 100, // Max 100 requests per 15 minutes
    windowMs: 15 * 60 * 1000,
    message: 'Too many requests from this IP, please try again after 15 minutes'
});
app.use('/api', limiter); // Apply to all API routes

// Import routes
import authRoutes from './routes/authRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import registrationRoutes from './routes/registrationRoutes.js';
import reportRoutes from './routes/reportRoutes.js';

// Mount routes
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/reports', reportRoutes);

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public/templates/index.html'));
});

app.get('/my-events.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public/templates/my-events.html'));
});

app.get('/admin-events.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public/templates/admin-events.html'));
});

app.get('/create-event.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public/templates/create-event.html'));
});

app.get('/login.html', (req, res) => {
    res.sendFile(path.join(__dirname, '../../frontend/public/templates/login.html'));
});

// Error handling middleware
app.use(errorHandler);

export default app;
