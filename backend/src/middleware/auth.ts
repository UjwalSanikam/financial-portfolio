// Middleware for JWT authentication
import { Request, Response, NextFunction } from 'express';
import { authService } from '../services/authService';

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'No token provided' });
        }

        const userId = authService.verifyToken(token);
        (req as any).userId = userId;
        next();
    } catch (error: any) {
        res.status(401).json({ error: error.message || 'Invalid token' });
    }
};
