import uvicorn
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import os
from dotenv import load_dotenv
from pydantic import BaseModel
from typing import List, Optional
import random

load_dotenv()

app = FastAPI(
    title="Portfolio ML Service",
    description="ML microservice for risk analysis and volatility prediction",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Models
class PredictionRequest(BaseModel):
    symbol: str
    historicalPrices: List[float]

class RiskScoreRequest(BaseModel):
    assets: List[dict]

class AnalysisRequest(BaseModel):
    portfolio: dict

# Health check endpoint
@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "service": "portfolio-ml"}

# Volatility prediction endpoint
@app.post("/predict")
async def predict(data: PredictionRequest):
    """Volatility prediction endpoint"""
    try:
        # Simple volatility calculation based on price changes
        if len(data.historicalPrices) < 2:
            raise HTTPException(status_code=400, detail="Need at least 2 price points")
        
        # Calculate basic volatility from price range
        prices = data.historicalPrices
        min_price = min(prices)
        max_price = max(prices)
        volatility = (max_price - min_price) / min_price if min_price > 0 else 0.1
        
        # Normalize to 0-1 range
        normalized_volatility = min(volatility, 1.0)
        confidence = 0.7 + (random.random() * 0.3)  # 0.7-1.0
        
        return {
            "symbol": data.symbol,
            "prediction": normalized_volatility,
            "confidence": confidence,
            "riskLevel": "HIGH" if normalized_volatility > 0.3 else "MEDIUM" if normalized_volatility > 0.15 else "LOW"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Risk score endpoint
@app.post("/risk-score")
async def risk_score(request: RiskScoreRequest):
    """Calculate risk scores for assets"""
    try:
        scores = []
        for asset in request.assets:
            score = random.random()  # Placeholder
            scores.append({
                "symbol": asset.get("symbol", "UNKNOWN"),
                "riskScore": score,
                "riskLevel": "HIGH" if score > 0.6 else "MEDIUM" if score > 0.3 else "LOW"
            })
        
        return {"assets": scores, "timestamp": None}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Portfolio analysis endpoint
@app.post("/analyze")
async def analyze_portfolio(request: AnalysisRequest):
    """Analyze full portfolio"""
    try:
        return {
            "analysis": {
                "totalAssets": len(request.portfolio.get("transactions", [])),
                "portfolioRiskScore": random.random(),
                "recommendedActions": ["Review high-risk assets", "Diversify holdings"]
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
