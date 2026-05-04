# ML Microservice - Python FastAPI

Dedicated ML service for risk analysis and volatility prediction using TensorFlow/Scikit-learn.

## Features
- XIRR and return calculations
- Historical volatility analysis
- Risk scoring
- Anomaly detection
- LSTM/Random Forest predictions

## Setup
1. Create virtual environment: `python -m venv venv`
2. Activate venv: `venv\Scripts\activate` (Windows)
3. Install dependencies: `pip install -r requirements.txt`
4. Copy `.env.example` to `.env` and configure
5. Start service: `uvicorn main:app --reload`

## API Endpoints
- `POST /predict` - Get volatility predictions
- `POST /risk-score` - Calculate asset risk
- `POST /analyze` - Full portfolio analysis
- `GET /health` - Health check

## Technologies
- FastAPI
- TensorFlow/Keras
- Scikit-learn
- Pandas/NumPy
