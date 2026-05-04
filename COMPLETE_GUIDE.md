# 🚀 Financial Portfolio Risk & Anomaly Detector - Complete Guide

## Project Overview

A full-stack web application for investment tracking with ML-powered risk prediction and anomaly detection. Features real-time portfolio analysis, volatility predictions, and risk scoring.

### Architecture
```
React Frontend (Port 3000)
    ↓ (REST API)
Node.js + Express Gateway (Port 5000)
    ↓
├─ MongoDB Database
└─ Python FastAPI ML Service (Port 8000)
```

---

## 📦 Features Implemented

### ✅ Backend (Node.js + Express)
- [x] User Authentication (JWT-based)
- [x] User Registration & Login
- [x] Portfolio CRUD Operations
- [x] Transaction Management
- [x] ML Service Integration
- [x] Prediction Storage
- [x] Error Handling Middleware
- [x] MongoDB Integration

### ✅ Frontend (React + TypeScript)
- [x] Login/Register Page
- [x] Dashboard with Portfolio List
- [x] Portfolio Detail View
- [x] Transaction Display
- [x] Risk Predictions Display
- [x] Responsive Design
- [x] API Integration with Axios
- [x] State Management (Zustand)

### ✅ ML Service (Python + FastAPI)
- [x] Health Check Endpoint
- [x] Volatility Prediction
- [x] Risk Scoring
- [x] Portfolio Analysis
- [x] CORS Support

---

## 🔧 Environment Setup

### Prerequisites
- Node.js 16+ and npm
- Python 3.9+
- MongoDB 4.4+ (optional - local dev)

### Installation

**1. Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
```

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-super-secret-key-here-min-32-chars
ML_SERVICE_URL=http://localhost:8000
NODE_ENV=development
```

**2. Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
```

Edit `frontend/.env`:
```env
VITE_API_BASE_URL=http://localhost:5000
```

**3. ML Service Setup**
```bash
cd ml-service
python -m venv venv
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux
pip install -r requirements.txt
cp .env.example .env
```

---

## ▶️ Running the Application

### Option 1: Run Each Service Separately

**Terminal 1 - ML Service:**
```bash
cd ml-service
venv\Scripts\activate
python -m uvicorn main:app --reload --port 8000
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
# Runs on http://localhost:3000
```

### Option 2: Docker Compose (Recommended)
```bash
docker-compose up --build
```

---

## 🧪 Testing the API

### Run Full Test Suite
```bash
node test-api.js
```

This tests:
1. ✅ Backend health check
2. ✅ ML service health check
3. ✅ User registration
4. ✅ User login
5. ✅ Portfolio creation
6. ✅ Get portfolios
7. ✅ Add transactions
8. ✅ ML predictions
9. ✅ Generate predictions
10. ✅ Get predictions

### Manual API Testing with curl

**1. Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

**2. Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123!"
  }'
```

**3. Create Portfolio** (use token from login)
```bash
curl -X POST http://localhost:5000/api/portfolio \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "name": "My Portfolio",
    "description": "Tech stocks and ETFs"
  }'
```

**4. Add Transaction**
```bash
curl -X POST http://localhost:5000/api/portfolio/PORTFOLIO_ID/transaction \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "assetSymbol": "AAPL",
    "quantity": 10,
    "purchasePrice": 150.50,
    "currentPrice": 175.25
  }'
```

**5. Generate Predictions**
```bash
curl -X POST http://localhost:5000/api/portfolio/PORTFOLIO_ID/predict \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/verify` - Verify token

### Portfolio Management
- `GET /api/portfolio` - Get all user portfolios
- `POST /api/portfolio` - Create new portfolio
- `DELETE /api/portfolio/:id` - Delete portfolio
- `POST /api/portfolio/:id/transaction` - Add transaction
- `GET /api/portfolio/:id/predictions` - Get predictions
- `POST /api/portfolio/:id/predict` - Generate predictions

### ML Service
- `GET /health` - Health check
- `POST /predict` - Volatility prediction
- `POST /risk-score` - Risk scoring
- `POST /analyze` - Portfolio analysis

---

## 🗄️ Database Schema

### User
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

### Portfolio
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  description: String,
  transactions: [{
    assetSymbol: String,
    quantity: Number,
    purchasePrice: Number,
    purchaseDate: Date,
    currentPrice: Number,
    riskScore: Number
  }],
  createdAt: Date,
  updatedAt: Date
}
```

### Prediction
```javascript
{
  _id: ObjectId,
  portfolioId: ObjectId,
  assetSymbol: String,
  predictedVolatility: Number,
  confidence: Number,
  riskLevel: String,
  timestamp: Date,
  expiresAt: Date
}
```

---

## 🔐 Security Features

- ✅ JWT-based Authentication
- ✅ Password Hashing with bcryptjs
- ✅ Authorization Middleware
- ✅ CORS Configuration
- ✅ Input Validation
- ✅ Environment Variables

---

## 📁 Project Structure

```
financial-portfolio/
├── frontend/                 # React + TypeScript
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API services
│   │   ├── store/           # State management
│   │   ├── styles/          # CSS styles
│   │   ├── App.tsx          # Router setup
│   │   └── main.tsx
│   ├── package.json
│   └── tsconfig.json
│
├── backend/                  # Node.js + Express
│   ├── src/
│   │   ├── models/          # Mongoose schemas
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Auth, error handling
│   │   ├── db.ts            # Database connection
│   │   └── server.ts        # Express app
│   ├── package.json
│   └── tsconfig.json
│
├── ml-service/              # Python + FastAPI
│   ├── main.py              # FastAPI app
│   ├── config.py            # Configuration
│   ├── models/              # ML models directory
│   ├── utils/               # Utility functions
│   ├── requirements.txt
│   └── .env.example
│
├── docker-compose.yml       # Docker orchestration
├── test-api.js              # API test suite
├── README.md
└── SETUP_GUIDE.md
```

---

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run
docker-compose up --build

# Access at:
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# ML Service: http://localhost:8000
# MongoDB: localhost:27017
```

### Production Deployment
1. Set up production MongoDB instance
2. Configure environment variables for production
3. Build frontend: `npm run build`
4. Use Node production server or serverless platform
5. Deploy ML service on dedicated GPU server (optional)

---

## 📈 Future Enhancements

- [ ] Real-time price data integration (Alpha Vantage, Yahoo Finance)
- [ ] Advanced ML models (LSTM, GRU for time series)
- [ ] WebSocket for real-time updates
- [ ] Email notifications for risk alerts
- [ ] Portfolio comparison & benchmarking
- [ ] Advanced analytics dashboard
- [ ] Mobile application
- [ ] Social features (share portfolios)

---

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check MongoDB is running
# Verify PORT 5000 is not in use
lsof -i :5000

# Reinstall dependencies
rm -rf node_modules
npm install
```

### Frontend won't connect to API
- Check `VITE_API_BASE_URL` in `.env`
- Verify backend is running on port 5000
- Check browser console for CORS errors

### ML Service errors
- Ensure all Python dependencies are installed
- Check port 8000 is available
- Verify FastAPI is running: `curl http://localhost:8000/health`

### MongoDB connection fails
- Install MongoDB Community Edition
- Or use MongoDB Atlas (cloud): Update `MONGODB_URI` in `.env`
- Ensure MongoDB service is running

---

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [FastAPI Tutorial](https://fastapi.tiangolo.com)
- [MongoDB Manual](https://docs.mongodb.com)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📄 License

MIT - Feel free to use this project for learning and development.

---

## 🤝 Support

For issues, questions, or suggestions, please create an issue in the repository.

---

**Built with ❤️ | Financial Portfolio Risk & Anomaly Detector v1.0**
