#!/usr/bin/env node

/**
 * Financial Portfolio Risk Detector - API Testing Script
 * Tests all endpoints in the system
 */

const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api';
const ML_URL = 'http://localhost:8000';

let authToken = '';
let userId = '';
let portfolioId = '';

const apiClient = axios.create({ baseURL: BASE_URL });
const mlClient = axios.create({ baseURL: ML_URL });

console.log('🚀 Starting API Test Suite...\n');

async function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function test(name, fn) {
    try {
        console.log(`📝 Testing: ${name}...`);
        await fn();
        console.log(`✅ ${name} - PASSED\n`);
        return true;
    } catch (error) {
        console.error(`❌ ${name} - FAILED`);
        console.error(`   Error: ${error.message}\n`);
        return false;
    }
}

async function runTests() {
    let passed = 0;
    let failed = 0;

    // Test 1: Health Check
    if (await test('Backend Health Check', async () => {
        const res = await apiClient.get('/health');
        console.log(`   Response: ${JSON.stringify(res.data)}`);
    })) passed++; else failed++;

    // Test 2: ML Service Health
    if (await test('ML Service Health Check', async () => {
        const res = await mlClient.get('/health');
        console.log(`   Response: ${JSON.stringify(res.data)}`);
    })) passed++; else failed++;

    // Test 3: User Registration
    if (await test('User Registration', async () => {
        const res = await apiClient.post('/auth/register', {
            email: `test${Date.now()}@example.com`,
            password: 'TestPassword123!',
            name: 'Test User'
        });
        authToken = res.data.token;
        userId = res.data.user.id;
        console.log(`   User ID: ${userId}`);
        console.log(`   Token: ${authToken.substring(0, 20)}...`);
    })) passed++; else failed++;

    // Test 4: User Login
    if (await test('User Login', async () => {
        const res = await apiClient.post('/auth/login', {
            email: `test${Date.now() - 1000}@example.com`,
            password: 'TestPassword123!'
        });
        console.log(`   Login Response: ${JSON.stringify(res.data.user)}`);
    })) passed++; else failed++;

    // Test 5: Create Portfolio
    if (await test('Create Portfolio', async () => {
        const res = await apiClient.post('/portfolio', {
            name: 'Tech Stocks Portfolio',
            description: 'A diverse tech stock portfolio'
        }, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        portfolioId = res.data._id;
        console.log(`   Portfolio ID: ${portfolioId}`);
        console.log(`   Portfolio Name: ${res.data.name}`);
    })) passed++; else failed++;

    // Test 6: Get Portfolios
    if (await test('Get User Portfolios', async () => {
        const res = await apiClient.get('/portfolio', {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   Total Portfolios: ${res.data.length}`);
    })) passed++; else failed++;

    // Test 7: Add Transaction
    if (await test('Add Transaction to Portfolio', async () => {
        const res = await apiClient.post(`/portfolio/${portfolioId}/transaction`, {
            assetSymbol: 'AAPL',
            quantity: 10,
            purchasePrice: 150.50,
            currentPrice: 175.25
        }, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   Transactions Count: ${res.data.transactions.length}`);
    })) passed++; else failed++;

    // Test 8: ML Prediction
    if (await test('ML Service Volatility Prediction', async () => {
        const res = await mlClient.post('/predict', {
            symbol: 'AAPL',
            historicalPrices: [150, 160, 165, 175]
        });
        console.log(`   Prediction: ${(res.data.prediction * 100).toFixed(2)}%`);
        console.log(`   Confidence: ${(res.data.confidence * 100).toFixed(1)}%`);
        console.log(`   Risk Level: ${res.data.riskLevel}`);
    })) passed++; else failed++;

    // Test 9: Generate Predictions
    if (await test('Generate Portfolio Predictions', async () => {
        const res = await apiClient.post(`/portfolio/${portfolioId}/predict`, {}, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   Predictions Generated: ${res.data.length}`);
    })) passed++; else failed++;

    // Test 10: Get Predictions
    if (await test('Get Portfolio Predictions', async () => {
        const res = await apiClient.get(`/portfolio/${portfolioId}/predictions`, {
            headers: { Authorization: `Bearer ${authToken}` }
        });
        console.log(`   Total Predictions: ${res.data.length}`);
        if (res.data.length > 0) {
            console.log(`   First Prediction: ${res.data[0].assetSymbol} - ${res.data[0].riskLevel}`);
        }
    })) passed++; else failed++;

    // Summary
    console.log('\n' + '='.repeat(50));
    console.log(`📊 Test Results: ${passed} Passed, ${failed} Failed`);
    console.log('='.repeat(50) + '\n');

    if (failed === 0) {
        console.log('🎉 All tests passed! Your application is working correctly.');
    } else {
        console.log(`⚠️  ${failed} test(s) failed. Please check the errors above.`);
    }

    process.exit(failed > 0 ? 1 : 0);
}

runTests().catch(err => {
    console.error('Fatal error:', err);
    process.exit(1);
});
