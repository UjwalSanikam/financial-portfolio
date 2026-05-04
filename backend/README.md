# Backend - Node.js + Express API

Express.js API gateway for portfolio management, authentication, and ML integration.

## Features
- User authentication with JWT
- MongoDB integration for data persistence
- API routes for portfolio management
- ML service communication
- Session management
- History tracking

## Setup
1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and configure MongoDB URI
3. Start dev server: `npm run dev`

## API Endpoints
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET/POST /api/portfolio` - Get/manage portfolio
- `POST /api/predict` - Get ML predictions
- `GET /api/history` - Transaction history

## Technologies
- Express.js
- MongoDB with Mongoose
- JWT authentication
- TypeScript
