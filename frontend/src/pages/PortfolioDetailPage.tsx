import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import apiClient from '../services/api'
import '../styles/portfolio.css'

export default function PortfolioDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [portfolio, setPortfolio] = useState<any>(null)
    const [predictions, setPredictions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        loadPortfolioData()
    }, [id])

    const loadPortfolioData = async () => {
        try {
            const token = localStorage.getItem('token')
            const [portfolioRes, predictionsRes] = await Promise.all([
                apiClient.get(`/portfolio`, {
                    headers: { Authorization: `Bearer ${token}` },
                }),
                apiClient.get(`/portfolio/${id}/predictions`, {
                    headers: { Authorization: `Bearer ${token}` },
                }),
            ])

            const portfolio = portfolioRes.data.find((p: any) => p._id === id)
            setPortfolio(portfolio)
            setPredictions(predictionsRes.data)
        } catch (error) {
            console.error('Error loading portfolio:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleGeneratePredictions = async () => {
        try {
            const token = localStorage.getItem('token')
            await apiClient.post(`/portfolio/${id}/predict`, {}, {
                headers: { Authorization: `Bearer ${token}` },
            })
            loadPortfolioData()
        } catch (error) {
            console.error('Error generating predictions:', error)
        }
    }

    if (loading) return <div className="loading">Loading...</div>
    if (!portfolio) return <div className="loading">Portfolio not found</div>

    return (
        <div className="portfolio-detail">
            <button onClick={() => navigate('/dashboard')} className="btn-back">
                ← Back
            </button>

            <header className="portfolio-header">
                <h1>{portfolio.name}</h1>
                <button onClick={handleGeneratePredictions} className="btn-primary">
                    Generate Predictions
                </button>
            </header>

            <section className="transactions-section">
                <h2>Assets ({portfolio.transactions?.length || 0})</h2>
                {portfolio.transactions && portfolio.transactions.length > 0 ? (
                    <div className="transactions-list">
                        {portfolio.transactions.map((tx: any, idx: number) => (
                            <div key={idx} className="transaction-item">
                                <span className="symbol">{tx.assetSymbol}</span>
                                <span className="quantity">Qty: {tx.quantity}</span>
                                <span className="price">Buy: ${tx.purchasePrice}</span>
                                {tx.currentPrice && (
                                    <span className="current-price">Current: ${tx.currentPrice}</span>
                                )}
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="empty">No transactions yet</p>
                )}
            </section>

            <section className="predictions-section">
                <h2>Risk Predictions</h2>
                {predictions.length > 0 ? (
                    <div className="predictions-list">
                        {predictions.map((pred: any) => (
                            <div key={pred._id} className={`prediction-card risk-${pred.riskLevel?.toLowerCase()}`}>
                                <h3>{pred.assetSymbol}</h3>
                                <p>Volatility: {(pred.predictedVolatility * 100).toFixed(2)}%</p>
                                <p>Confidence: {(pred.confidence * 100).toFixed(1)}%</p>
                                <span className="risk-badge">{pred.riskLevel}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="empty">No predictions yet. Click "Generate Predictions" to start.</p>
                )}
            </section>
        </div>
    )
}
