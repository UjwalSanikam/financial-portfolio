# ML Service Models

This directory contains trained ML models for:
- LSTM models for volatility prediction
- Random Forest models for risk scoring
- Anomaly detection models

## Model Loading

Models are loaded on service startup and kept in memory for fast inference.

## Adding Models

Place pre-trained models in this directory:
- `volatility_lstm.h5` - TensorFlow/Keras LSTM model
- `risk_scorer.pkl` - Scikit-learn Random Forest
- `anomaly_detector.pkl` - Isolation Forest model
