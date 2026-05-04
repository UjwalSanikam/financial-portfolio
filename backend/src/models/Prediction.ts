import mongoose from 'mongoose';

const predictionSchema = new mongoose.Schema({
    portfolioId: { type: mongoose.Schema.Types.ObjectId, ref: 'Portfolio', required: true },
    assetSymbol: String,
    predictedVolatility: Number,
    confidence: Number,
    riskLevel: String,
    dataSource: { type: String, default: 'unknown' },
    timestamp: { type: Date, default: Date.now },
    expiresAt: { type: Date, default: () => new Date(+new Date() + 24 * 60 * 60 * 1000) },
});

export const Prediction = mongoose.model('Prediction', predictionSchema);
