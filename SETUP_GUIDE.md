# 🚀 Project Setup Guide

## Complete Project Structure Created ✅

Your Financial Portfolio Risk & Anomaly Detector has been fully scaffolded with all three components ready for development.

## 📁 Folder Structure

```
financial portfolio/
├── frontend/               # React dashboard (Port 3000)
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service (Axios)
│   │   ├── store/         # Zustand state management
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── Dockerfile
│   └── .env.example
│
├── backend/                # Node.js + Express API (Port 5000)
│   ├── src/
│   │   ├── routes/        # API routes
│   │   ├── models/        # Mongoose schemas
│   │   ├── middleware/    # JWT auth, etc
│   │   ├── services/      # Business logic
│   │   └── server.ts      # Express app
│   ├── package.json
│   ├── tsconfig.json
│   ├── Dockerfile
│   └── .env.example
│
├── ml-service/             # Python FastAPI (Port 8000)
│   ├── models/            # Trained ML models
│   ├── routes/            # API routes
│   ├── utils/             # Calculations, preprocessing
│   ├── main.py            # FastAPI app
│   ├── config.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── .env.example
│
├── docker-compose.yml      # Multi-container orchestration
├── .gitignore
├── README.md              # Full documentation
└── .github/
    └── copilot-instructions.md
```

## ⚡ Quick Start (3 Steps)

### Step 1: Install Dependencies

**Backend**
```powershell
cd backend
npm install
```

**Frontend**
```powershell
cd frontend
npm install
```

**ML Service**
```powershell
cd ml-service
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
```

### Step 2: Configure Environment Variables

Copy `.env.example` to `.env` in each folder:

**Backend** (`backend/.env`)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-super-secret-key-here-min-32-chars
ML_SERVICE_URL=http://localhost:8000
NODE_ENV=development
```

**Frontend** (`frontend/.env`)
```
VITE_API_BASE_URL=http://localhost:5000
VITE_APP_NAME=Portfolio Dashboard
```

**ML Service** (`ml-service/.env`)
```
PORT=8000
HOST=127.0.0.1
ENVIRONMENT=development
LOG_LEVEL=info
```

### Step 3: Start Services in Order

**Terminal 1 - ML Service**
```powershell
cd ml-service
venv\Scripts\activate
uvicorn main:app --reload
# Runs on http://localhost:8000
```

**Terminal 2 - Backend**
```powershell
cd backend
npm run dev
# Runs on http://localhost:5000
```

**Terminal 3 - Frontend**
```powershell
cd frontend
npm run dev
# Runs on http://localhost:3000
```

**Or use Docker** (recommended)
```powershell
docker-compose up --build
```

## 🔧 Useful Commands

### Frontend
```bash
npm run dev       # Start dev server
npm run build     # Production build
npm run preview   # Preview build locally
npm run lint      # Run ESLint
```

### Backend
```bash
npm run dev       # Start with hot reload
npm run build     # Compile TypeScript
npm start         # Run compiled JS
npm run lint      # Run ESLint
```

### ML Service
```bash
uvicorn main:app --reload        # Start with hot reload
uvicorn main:app --host 0.0.0.0  # Accessible from network
pip install -r requirements.txt    # Install packages
```

## 📊 Project Architecture

```
User (React)
    ↓
API Gateway (Node.js/Express)
    ↓
├─ Database (MongoDB) [User data, portfolios, predictions]
└─ ML Microservice (FastAPI) [Predictions, risk scoring]
```

**Data Flow:**
1. User enters portfolio data in React dashboard
2. Frontend sends to Node.js backend via HTTP/REST
3. Backend validates with middleware, stores in MongoDB
4. Backend forwards data to ML service for analysis
5. ML service returns predictions
6. Backend saves predictions and returns to frontend
7. Frontend displays visualizations

## 🎯 Next Development Steps

1. **Authentication Implementation**
   - Implement JWT login in `backend/src/routes/auth.ts`
   - Add auth guards to protected routes
   - Implement user registration

2. **Database Setup**
   - Install MongoDB locally or use cloud service
   - Test Mongoose connection in backend
   - Create database indexes

3. **Backend API Completion**
   - Implement all routes in `routes/`
   - Add request validation
   - Integrate with ML service

4. **Frontend Features**
   - Build dashboard components in `src/components/`
   - Create pages for login, portfolio, predictions
   - Implement charts with Chart.js

5. **ML Model Integration**
   - Train LSTM for volatility prediction
   - Train Random Forest for risk scoring
   - Save models in `ml-service/models/`
   - Implement prediction endpoints

6. **Testing & Deployment**
   - Add unit tests
   - API testing with Postman/Insomnia
   - Deploy with Docker

## 📚 Key Files to Explore

- [Frontend README](frontend/README.md)
- [Backend README](backend/README.md)
- [ML Service README](ml-service/README.md)
- [Main README](README.md) - Full architecture docs

## 🐛 Troubleshooting

**MongoDB connection error?**
- Install MongoDB Community Edition
- Or use MongoDB Atlas (cloud)
- Update MONGODB_URI in `.env`

**CORS errors?**
- Check `ML_SERVICE_URL` in backend `.env`
- Check `VITE_API_BASE_URL` in frontend `.env`
- Update CORS settings in Express

**Port already in use?**
- Change PORT in `.env` files
- Update service URLs accordingly

## 🎓 Learning Resources

- **React**: https://react.dev
- **Express**: https://expressjs.com
- **FastAPI**: https://fastapi.tiangolo.com
- **MongoDB**: https://docs.mongodb.com

---

**You're all set! Start with Step 1 above and reach out if you need help implementing any features.** 🚀
