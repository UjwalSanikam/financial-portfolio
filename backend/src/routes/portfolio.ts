import { Router, Request, Response } from 'express';
import multer from 'multer';
import { authMiddleware } from '../middleware/auth';
import { portfolioService } from '../services/portfolioService';

const router = Router();

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 2 * 1024 * 1024 },
});

router.get('/', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const portfolios = await portfolioService.getPortfolios(userId);
        res.json(portfolios);
    } catch (error: any) {
        res.status(500).json({ error: error.message });
    }
});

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

router.post('/:id/transaction', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const { id } = req.params;
        const transaction = req.body;

        if (!transaction.assetSymbol || !transaction.quantity || !transaction.purchasePrice) {
            return res.status(400).json({ error: 'Asset symbol, quantity, and purchase price are required' });
        }

        const portfolio = await portfolioService.addTransaction(id, userId, transaction);
        res.json(portfolio);
    } catch (error: any) {
        res.status(404).json({ error: error.message });
    }
});

router.post('/:id/import-csv', authMiddleware, upload.single('file'), async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const { id } = req.params;
        if (!req.file?.buffer) {
            return res.status(400).json({ error: 'No CSV file uploaded (field name: file)' });
        }
        const name = req.file.originalname?.toLowerCase() || '';
        if (!name.endsWith('.csv')) {
            return res.status(400).json({ error: 'File must be a .csv export' });
        }
        const text = req.file.buffer.toString('utf8');
        const result = await portfolioService.importTransactionsFromCsv(id, userId, text);
        res.status(201).json({
            added: result.added,
            errors: result.errors,
            portfolio: result.portfolio,
        });
    } catch (error: any) {
        const msg = error.message || 'Import failed';
        const status = msg === 'Portfolio not found' ? 404 : 400;
        res.status(status).json({ error: msg });
    }
});

router.get('/:id/predictions', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const { id } = req.params;
        const predictions = await portfolioService.getPredictions(id, userId);
        res.json(predictions);
    } catch (error: any) {
        const status = error.message === 'Portfolio not found' ? 404 : 500;
        res.status(status).json({ error: error.message });
    }
});

router.post('/:id/predict', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const { id } = req.params;
        const predictions = await portfolioService.generatePredictions(id, userId);
        res.json(predictions);
    } catch (error: any) {
        const status = error.message === 'Portfolio not found' ? 404 : 500;
        res.status(status).json({ error: error.message });
    }
});

router.delete('/:id', authMiddleware, async (req: Request, res: Response) => {
    try {
        const userId = (req as any).userId;
        const { id } = req.params;
        await portfolioService.deletePortfolio(id, userId);
        res.json({ message: 'Portfolio deleted successfully' });
    } catch (error: any) {
        const status = error.message === 'Portfolio not found' ? 404 : 500;
        res.status(status).json({ error: error.message });
    }
});

export default router;
