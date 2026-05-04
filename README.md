# Financial Portfolio Risk & Anomaly Detector

A full-stack application for investment tracking with ML-powered risk prediction and anomaly detection.

## 🏗️ Architecture

### Three-Layer Architecture
```
React Frontend (Port 3000)
    ↓
Node.js + Express API Gateway (Port 5000)
    ↓
Python FastAPI ML Microservice (Port 8000)
    ↓
MongoDB Database
```

### Frontend (React + TypeScript)
- Dashboard UI with real-time portfolio visualization
- Interactive charts and risk indicators
- User authentication interface
- Transaction management forms

### Backend (Node.js + Express)
- RESTful API gateway
- JWT authentication & session management
- MongoDB integration for user data and history
- Request routing to ML service
- Data persistence and caching

### ML Service (Python + FastAPI)
- Time-series analysis with historical data
- Volatility prediction using LSTM networks
- Risk scoring with Random Forest models
- Anomaly detection algorithms
- XIRR and financial metrics calculations

## 📦 Quick Setup

### Prerequisites
- Node.js 16+ and npm
- Python 3.9+
- MongoDB 4.4+

### Installation

1. **Clone & Navigate**
```bash
cd "financial portfolio"
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB URI
npm run dev
```

3. **ML Service Setup**
```bash
cd ml-service
python -m venv venv
venv\Scripts\activate  # Windows
pip install -r requirements.txt
cp .env.example .env
uvicorn main:app --reload
```

4. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

## 🚀 Features

- ✅ Portfolio transaction tracking
- ✅ Real-time risk assessment
- ✅ Volatility predictions using LSTM
- ✅ Anomaly detection for unusual price movements
- ✅ User authentication with JWT
- ✅ Transaction history & analytics
- ✅ Interactive visualizations with Chart.js
- ✅ RESTful API design

## 📋 Component Details

See individual README files:
- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [ML Service README](ml-service/README.md)

## 🔄 Data Flow

1. User logs in via React dashboard
2. Frontend sends portfolio data to Node API
3. Node validates user and forwards to ML service
4. ML service calculates risk scores & predictions
5. Results saved in MongoDB via Node
6. Frontend receives and displays predictions

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite, Chart.js |
| Backend | Node.js, Express, MongoDB, JWT |
| ML | FastAPI, TensorFlow, Scikit-learn, Pandas |
| DevOps | Docker (optional), npm, pip |

## 📝 Environment Variables

Each service has a `.env.example` file. Copy and configure:
- **Backend**: MongoDB URI, JWT secret, ML service URL
- **Frontend**: API base URL
- **ML Service**: Port, environment settings

## 📚 API Documentation

### Backend Endpoints
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/portfolio` - Get user portfolio
- `POST /api/portfolio` - Create/update portfolio
- `POST /api/predict` - Get ML predictions
- `GET /api/history` - Transaction history

### ML Service Endpoints
- `GET /health` - Service health check
- `POST /predict` - Volatility prediction
- `POST /risk-score` - Asset risk scoring
- `POST /analyze` - Portfolio analysis

## 🎯 Next Steps

1. Install dependencies in each folder
2. Configure `.env` files with your settings
3. Start services in order: ML → Backend → Frontend
4. Access dashboard at `http://localhost:3000`
5. Implement authentication flows
6. Build portfolio management features
7. Train and integrate ML models

## 📄 License

MIT
