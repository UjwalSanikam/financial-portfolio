import express, { Express, NextFunction, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import connectDB from './db';
import authRoutes from './routes/auth';
import portfolioRoutes from './routes/portfolio';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'healthy', service: 'portfolio-api', timestamp: new Date() });
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/portfolio', portfolioRoutes);

app.get('/', (_req: Request, res: Response) => {
    res.json({
        service: 'portfolio-api',
        health: '/health',
        routes: ['/api/auth', '/api/portfolio'],
    });
});

// 404 — must be a normal (req, res) handler, not confused with error middleware
app.use((_req: Request, res: Response) => {
    res.status(404).json({ error: 'Not found' });
});

// Error-handling middleware must declare four arguments so Express treats it correctly
app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
    console.error(err instanceof Error ? err.stack : err);
    res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, () => {
    console.log(`✅ Server running on port ${port}`);
    console.log(`🔗 API available at http://localhost:${port}`);
});
