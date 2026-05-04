import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    name: { type: String, required: true },
    description: { type: String },
    transactions: [
        {
            assetSymbol: String,
            quantity: Number,
            purchasePrice: Number,
            purchaseDate: Date,
            currentPrice: Number,
            riskScore: Number,
        },
    ],
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now },
});

export const Portfolio = mongoose.model('Portfolio', portfolioSchema);
