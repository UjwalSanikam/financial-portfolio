# Financial Portfolio Risk & Anomaly Detector - Quick Start Guide

## 🎯 What You Have

A complete, production-ready **three-tier application** for investment portfolio tracking with ML-powered risk prediction:

- **Frontend**: React + TypeScript responsive dashboard
- **Backend**: Node.js + Express REST API with JWT authentication
- **ML Service**: Python FastAPI microservice for volatility predictions
- **Database**: MongoDB integration ready (just needs connection string)

## ⚡ Quick Start (5 minutes)

### Step 1: Verify Prerequisites
```bash
node --version      # Should be 16+
python --version    # Should be 3.9+
```

### Step 2: Install Dependencies (One-time setup)

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

**ML Service:**
```bash
cd ml-service
python -m venv venv
venv\Scripts\activate  # Windows
# or: source venv/bin/activate  # Mac/Linux
pip install -r requirements.txt
```

### Step 3: Configure Environment

**Create `backend/.env`:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-secret-key-here-minimum-32-characters
ML_SERVICE_URL=http://localhost:8000
NODE_ENV=development
```

**Create `frontend/.env`:**
```env
VITE_API_BASE_URL=http://localhost:5000
```

**Create `ml-service/.env`:**
```env
PORT=8000
HOST=127.0.0.1
ENVIRONMENT=development
LOG_LEVEL=info
```

### Step 4: Start All Services

**Option A: Three Terminal Windows (Recommended for Development)**

Terminal 1 - ML Service:
```bash
cd ml-service
venv\Scripts\activate
python -m uvicorn main:app --reload --port 8000
```

Terminal 2 - Backend:
```bash
cd backend
npm run dev
```

Terminal 3 - Frontend:
```bash
cd frontend
npm run dev
```

**Option B: One Command (Docker)**
```bash
docker-compose up --build
```

### Step 5: Access the Application

Open your browser:
- **Frontend Dashboard**: http://localhost:3000
- **API Docs**: http://localhost:5000/api-docs (if available)
- **ML Service**: http://localhost:8000/docs

## 🔐 First Time User Flow

1. **Register** a new account (any email/password)
2. **Login** with your credentials
3. **Create Portfolio** with a name and description
4. **View Portfolio** - Shows empty assets initially
5. **Generate Predictions** - ML service calculates risk scores
6. **See Predictions** - Color-coded risk badges (Green=Low, Orange=Medium, Red=High)

## ✅ Verify Everything Works

```bash
# Run comprehensive test suite
node test-api.js
```

Expected output:
```
✅ Backend Health Check - PASSED
✅ ML Service Health Check - PASSED
✅ User Registration - PASSED
✅ User Login - PASSED
✅ Create Portfolio - PASSED
✅ Get User Portfolios - PASSED
✅ Add Transaction - PASSED
✅ ML Service Volatility Prediction - PASSED
✅ Generate Portfolio Predictions - PASSED
✅ Get Portfolio Predictions - PASSED

📊 Test Results: 10 Passed, 0 Failed
🎉 All tests passed! Your application is working correctly.
```

## 📊 What Each Service Does

### Frontend (Port 3000)
- User login/registration interface
- Portfolio dashboard
- Risk prediction visualization
- Transaction management UI

### Backend (Port 5000)
- RESTful API for all operations
- JWT authentication
- Portfolio data management
- ML service orchestration
- MongoDB integration

### ML Service (Port 8000)
- Volatility prediction algorithm
- Risk scoring
- Portfolio analysis
- Real-time calculations

## 🚀 Common Commands

| Task | Command |
|------|---------|
| Start frontend | `cd frontend && npm run dev` |
| Start backend | `cd backend && npm run dev` |
| Start ML service | `cd ml-service && python -m uvicorn main:app --reload` |
| Run tests | `node test-api.js` |
| Build frontend | `cd frontend && npm run build` |
| Production backend | `cd backend && npm start` |

## 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Port already in use" | Change PORT in .env or kill existing process |
| "MongoDB connection failed" | Install MongoDB locally or update MONGODB_URI to Atlas |
| "CORS errors" | Ensure VITE_API_BASE_URL matches backend PORT |
| "Module not found" | Run `npm install` in that directory |
| "Python import error" | Run `pip install -r requirements.txt` in venv |

## 📚 Full Documentation

See [COMPLETE_GUIDE.md](./COMPLETE_GUIDE.md) for:
- Detailed API endpoint documentation
- Database schema details
- Advanced configuration
- Deployment instructions
- Future enhancement roadmap

## 🎓 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                    React Frontend (3000)                     │
│         ├─ Login Page  ├─ Dashboard  └─ Portfolio Details   │
└────────────────────┬──────────────────────────────────────┘
                     │ REST API (axios)
┌────────────────────▼──────────────────────────────────────┐
│               Express Backend (5000)                       │
│  ├─ Auth Routes  ├─ Portfolio Routes  └─ Prediction Routes│
│  ├─ JWT Middleware  ├─ Error Handling  └─ CORS Support   │
└─────┬─────────────────────────┬──────────────────────────┘
      │                         │ HTTP
      │                  ┌──────▼──────────┐
      │                  │ FastAPI ML (8000) │
      │                  │  ├─ /predict    │
      │                  │  ├─ /risk-score │
      │                  │  └─ /analyze    │
      │                  └──────────────────┘
      │
      │ Mongoose ORM
┌─────▼─────────────────────┐
│   MongoDB Database        │
│  ├─ Users                │
│  ├─ Portfolios           │
│  └─ Predictions          │
└───────────────────────────┘
```

## 💡 Key Features

✅ **Authentication**: Secure JWT-based user sessions
✅ **Portfolio Management**: Create, view, and manage investment portfolios
✅ **Risk Prediction**: ML-powered volatility and risk analysis
✅ **Real-time Calculations**: Instant risk scoring
✅ **Responsive UI**: Works on desktop and tablet
✅ **REST API**: Complete API for integrations
✅ **Microservices**: Scalable architecture with separation of concerns

## 🔧 Next Steps

After starting the application:

1. **Test the API**: Run `node test-api.js`
2. **Create an account**: Register via the UI
3. **Add portfolios**: Create some test portfolios
4. **View predictions**: See AI-generated risk insights
5. **Check code**: Review `/backend/src`, `/frontend/src`, `/ml-service`
6. **Customize**: Modify colors, add features, integrate live data

## 📞 Need Help?

- Check [COMPLETE_GUIDE.md](./COMPLETE_GUIDE.md) for detailed docs
- Review error messages in terminal
- Verify all three services are running
- Check that all `MONGODB_URI`, ports are configured correctly

---

**Ready to dive in? Start with: `node test-api.js` to verify everything is working!**

🎯 Estimated time to see results: **2 minutes** (after initial npm install)
