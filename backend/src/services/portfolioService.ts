import { Portfolio } from '../models/Portfolio';
import { Prediction } from '../models/Prediction';
import { mlService } from './mlService';
import { parsePortfolioCsv } from '../utils/csvPortfolioImport';

async function getOwnedPortfolio(portfolioId: string, userId: string) {
    const portfolio = await Portfolio.findOne({ _id: portfolioId, userId });
    if (!portfolio) {
        throw new Error('Portfolio not found');
    }
    return portfolio;
}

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

    async addTransaction(portfolioId: string, userId: string, transaction: any) {
        const portfolio = await getOwnedPortfolio(portfolioId, userId);

        portfolio.transactions.push(transaction as any);
        await portfolio.save();
        return portfolio;
    },

    async importTransactionsFromCsv(portfolioId: string, userId: string, csvText: string) {
        const portfolio = await getOwnedPortfolio(portfolioId, userId);
        const { rows, errors } = parsePortfolioCsv(csvText);
        if (!rows.length && errors.length) {
            throw new Error(errors.slice(0, 5).join('; '));
        }
        for (const row of rows) {
            portfolio.transactions.push(row as any);
        }
        await portfolio.save();
        return {
            portfolio,
            added: rows.length,
            errors,
        };
    },

    async getPredictions(portfolioId: string, userId: string) {
        await getOwnedPortfolio(portfolioId, userId);
        return await Prediction.find({ portfolioId }).sort({ timestamp: -1 });
    },

    async generatePredictions(portfolioId: string, userId: string) {
        const portfolio = await getOwnedPortfolio(portfolioId, userId);

        await Prediction.deleteMany({ portfolioId });

        const predictions: any[] = [];
        for (const transaction of portfolio.transactions) {
            try {
                const buy = Number(transaction.purchasePrice);
                const rawCurrent = transaction.currentPrice;
                const parsedCurrent =
                    rawCurrent != null && rawCurrent !== undefined ? Number(rawCurrent) : NaN;
                const current =
                    Number.isFinite(parsedCurrent) && parsedCurrent > 0 ? parsedCurrent : buy;
                const historicalPrices = [buy, current];

                const result = await mlService.predictVolatility({
                    symbol: String(transaction.assetSymbol).trim().toUpperCase(),
                    use_live_data: true,
                    historicalPrices,
                });

                const vol = result.prediction ?? 0;
                const prediction = new Prediction({
                    portfolioId,
                    assetSymbol: transaction.assetSymbol,
                    predictedVolatility: vol,
                    confidence: result.confidence ?? 0.5,
                    riskLevel:
                        (result.riskLevel as string) ||
                        (vol > 0.3 ? 'HIGH' : vol > 0.15 ? 'MEDIUM' : 'LOW'),
                    dataSource: (result.source as string) || 'unknown',
                });

                await prediction.save();
                predictions.push(prediction);
            } catch (error) {
                console.error(`Prediction error for ${transaction.assetSymbol}:`, error);
            }
        }

        return predictions;
    },

    async deletePortfolio(portfolioId: string, userId: string) {
        const res = await Portfolio.findOneAndDelete({ _id: portfolioId, userId });
        if (!res) {
            throw new Error('Portfolio not found');
        }
        await Prediction.deleteMany({ portfolioId });
    },
};
