import { Router, Request, Response } from 'express';
import { authMiddleware } from '../middleware/auth';
import { portfolioService } from '../services/portfolioService';

const router = Router();

// Get all portfolios for user
router.get('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const portfolios = await portfolioService.getPortfolios(userId);
        res.json(portfolios);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Create portfolio
router.post('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const { name, description } = req.body;

        if (!name) {
            return res.status(400).json({ error: 'Portfolio name is required' });
        }

        const portfolio = await portfolioService.createPortfolio(userId, name, description);
        res.status(201).json(portfolio);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Add transaction to portfolio
router.post('/:id/transaction', authMiddleware, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const transaction = req.body;

        if (!transaction.assetSymbol || !transaction.quantity || !transaction.purchasePrice) {
            return res.status(400).json({ error: 'Asset symbol, quantity, and purchase price are required' });
        }

        const portfolio = await portfolioService.addTransaction(id, transaction);
        res.json(portfolio);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Get predictions for portfolio
router.get('/:id/predictions', authMiddleware, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const predictions = await portfolioService.getPredictions(id);
        res.json(predictions);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Generate predictions
router.post('/:id/predict', authMiddleware, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const predictions = await portfolioService.generatePredictions(id);
        res.json(predictions);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

// Delete portfolio
router.delete('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        await portfolioService.deletePortfolio(id);
        res.json({ message: 'Portfolio deleted successfully' });
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

export default router;
