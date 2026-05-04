// Service for ML integration
import axios from 'axios';

const ML_SERVICE_URL = process.env.ML_SERVICE_URL || 'http://localhost:8000';

export const mlService = {
    predictVolatility: async (historicalData: any) => {
        try {
            const response = await axios.post(`${ML_SERVICE_URL}/predict`, historicalData);
            return response.data;
        } catch (error) {
            console.error('ML Service error:', error);
            throw error;
        }
    },

    calculateRiskScore: async (assets: any[]) => {
        try {
            const response = await axios.post(`${ML_SERVICE_URL}/risk-score`, { assets });
            return response.data;
        } catch (error) {
            console.error('ML Service error:', error);
            throw error;
        }
    },

    analyzePortfolio: async (portfolio: any) => {
        try {
            const response = await axios.post(`${ML_SERVICE_URL}/analyze`, portfolio);
            return response.data;
        } catch (error) {
            console.error('ML Service error:', error);
            throw error;
        }
    },
};
