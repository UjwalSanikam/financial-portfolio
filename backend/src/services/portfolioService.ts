import { Portfolio } from '../models/Portfolio';
import { Prediction } from '../models/Prediction';
import { mlService } from './mlService';

export const portfolioService = {
    async getPortfolios(userId: string) {
        return await Portfolio.find({ userId });
    },

    async createPortfolio(userId: string, name: string, description?: string) {
        const portfolio = new Portfolio({
            userId,
            name,
            description,
            transactions: [],
        });
        await portfolio.save();
        return portfolio;
    },

    async addTransaction(portfolioId: string, transaction: any) {
        const portfolio = await Portfolio.findById(portfolioId);
        if (!portfolio) {
            throw new Error('Portfolio not found');
        }

        portfolio.transactions.push(transaction);
        await portfolio.save();
        return portfolio;
    },

    async getPredictions(portfolioId: string) {
        return await Prediction.find({ portfolioId }).sort({ timestamp: -1 });
    },

    async generatePredictions(portfolioId: string) {
        const portfolio = await Portfolio.findById(portfolioId);
        if (!portfolio) {
            throw new Error('Portfolio not found');
        }

        // Send to ML service for predictions
        const predictions: any[] = [];
        for (const transaction of portfolio.transactions) {
            try {
                const result = await mlService.predictVolatility({
                    symbol: transaction.assetSymbol,
                    historicalPrices: [transaction.purchasePrice, transaction.currentPrice],
                });

                const prediction = new Prediction({
                    portfolioId,
                    assetSymbol: transaction.assetSymbol,
                    predictedVolatility: result.prediction || 0,
                    confidence: result.confidence || 0.5,
                    riskLevel: result.prediction > 0.3 ? 'HIGH' : result.prediction > 0.15 ? 'MEDIUM' : 'LOW',
                });

                await prediction.save();
                predictions.push(prediction);
            } catch (error) {
                console.error(`Prediction error for ${transaction.assetSymbol}:`, error);
            }
        }

        return predictions;
    },

    async deletePortfolio(portfolioId: string) {
        await Portfolio.findByIdAndDelete(portfolioId);
        await Prediction.deleteMany({ portfolioId });
    },
};
