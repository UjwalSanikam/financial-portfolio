"""ML Service configuration"""
import os
from dotenv import load_dotenv

load_dotenv()

PORT = int(os.getenv("PORT", 8000))
HOST = os.getenv("HOST", "127.0.0.1")
ENVIRONMENT = os.getenv("ENVIRONMENT", "development")
LOG_LEVEL = os.getenv("LOG_LEVEL", "info")

# Model paths
MODELS_DIR = os.path.join(os.path.dirname(__file__), "models")
LSTM_MODEL_PATH = os.path.join(MODELS_DIR, "volatility_lstm.h5")
RF_MODEL_PATH = os.path.join(MODELS_DIR, "risk_scorer.pkl")
ANOMALY_MODEL_PATH = os.path.join(MODELS_DIR, "anomaly_detector.pkl")
