import os
import random
from typing import List, Optional

import numpy as np
import uvicorn
import yfinance as yf
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

load_dotenv()

app = FastAPI(
    title="Portfolio ML Service",
    description="Volatility estimates from live Yahoo Finance data with CSV/manual fallback",
    version="1.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class PredictionRequest(BaseModel):
    symbol: str
    historicalPrices: Optional[List[float]] = None
    use_live_data: bool = Field(
        default=True,
        description="If true, fetch recent daily closes from Yahoo Finance for volatility.",
    )


class RiskScoreRequest(BaseModel):
    assets: List[dict]


class AnalysisRequest(BaseModel):
    portfolio: dict


def _risk_level(normalized_vol: float) -> str:
    if normalized_vol > 0.3:
        return "HIGH"
    if normalized_vol > 0.15:
        return "MEDIUM"
    return "LOW"


def _manual_volatility(prices: List[float]) -> tuple[float, float, str]:
    if len(prices) < 2:
        raise HTTPException(status_code=400, detail="Need at least 2 price points for manual mode")
    min_price = min(prices)
    max_price = max(prices)
    volatility = (max_price - min_price) / min_price if min_price > 0 else 0.1
    normalized = float(min(volatility, 1.0))
    confidence = 0.55 + random.random() * 0.25
    return normalized, confidence, "manual_prices"


def _live_volatility(symbol: str) -> Optional[tuple[float, float, str, int]]:
    """Return (normalized_vol, confidence, source, sample_days) or None if data unavailable."""
    sym = symbol.strip().upper()
    if not sym:
        return None
    try:
        ticker = yf.Ticker(sym)
        hist = ticker.history(period="6mo", interval="1d", auto_adjust=True)
    except Exception:
        return None
    if hist is None or hist.empty or "Close" not in hist.columns:
        return None
    close = hist["Close"].astype(float).dropna()
    if len(close) < 10:
        return None
    returns = close.pct_change().dropna()
    if returns.empty:
        return None
    daily_std = float(returns.std())
    if daily_std <= 0 or np.isnan(daily_std):
        return None
    ann_vol = daily_std * float(np.sqrt(252))
    # Map annualized vol (often ~0.15–0.8 for equities) into 0–1 display scale
    normalized = float(min(max(ann_vol / 1.15, 0.0), 1.0))
    n = int(len(returns))
    confidence = float(min(0.96, 0.52 + 0.44 * min(n / 120.0, 1.0)))
    return normalized, confidence, "live_yfinance", n


@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "portfolio-ml"}


@app.post("/predict")
async def predict(data: PredictionRequest):
    """
    Volatility-style score in [0, 1].
    Primary: recent daily returns from Yahoo Finance (yfinance).
    Fallback: two-point range from historicalPrices when live data is disabled or unavailable.
    """
    try:
        source = "manual_prices"
        normalized = None
        confidence = None
        sample_days: Optional[int] = None

        if data.use_live_data:
            live = _live_volatility(data.symbol)
            if live is not None:
                normalized, confidence, source, sample_days = live

        if normalized is None and data.historicalPrices and len(data.historicalPrices) >= 2:
            normalized, confidence, source = _manual_volatility(data.historicalPrices)
            sample_days = len(data.historicalPrices)

        if normalized is None:
            raise HTTPException(
                status_code=422,
                detail="Could not load live prices for this symbol and no valid manual prices were provided.",
            )

        risk = _risk_level(normalized)
        out = {
            "symbol": data.symbol.strip().upper(),
            "prediction": normalized,
            "confidence": confidence,
            "riskLevel": risk,
            "source": source,
        }
        if sample_days is not None:
            out["sampleSize"] = sample_days
        return out
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e)) from e


@app.post("/risk-score")
async def risk_score(request: RiskScoreRequest):
    try:
        scores = []
        for asset in request.assets:
            score = random.random()
            scores.append(
                {
                    "symbol": asset.get("symbol", "UNKNOWN"),
                    "riskScore": score,
                    "riskLevel": "HIGH" if score > 0.6 else "MEDIUM" if score > 0.3 else "LOW",
                }
            )
        return {"assets": scores, "timestamp": None}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e)) from e


@app.post("/analyze")
async def analyze_portfolio(request: AnalysisRequest):
    try:
        return {
            "analysis": {
                "totalAssets": len(request.portfolio.get("transactions", [])),
                "portfolioRiskScore": random.random(),
                "recommendedActions": ["Review high-risk assets", "Diversify holdings"],
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e)) from e


if __name__ == "__main__":
    port = int(os.getenv("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
