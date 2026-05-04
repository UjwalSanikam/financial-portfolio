import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import apiClient from '../services/api'
import '../styles/components.css'
import '../styles/portfolio.css'

export default function PortfolioDetailPage() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [portfolio, setPortfolio] = useState<any>(null)
    const [predictions, setPredictions] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [showTxnForm, setShowTxnForm] = useState(false)
    const [symbol, setSymbol] = useState('')
    const [quantity, setQuantity] = useState('')
    const [purchasePrice, setPurchasePrice] = useState('')
    const [currentPrice, setCurrentPrice] = useState('')
    const [txnLoading, setTxnLoading] = useState(false)
    const [txnError, setTxnError] = useState('')
    const [predictLoading, setPredictLoading] = useState(false)
    const [predictError, setPredictError] = useState('')
    const [csvImporting, setCsvImporting] = useState(false)
    const [csvMessage, setCsvMessage] = useState('')
    const csvInputRef = useRef<HTMLInputElement>(null)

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
        setPredictError('')
        setPredictLoading(true)
        try {
            const token = localStorage.getItem('token')
            await apiClient.post(`/portfolio/${id}/predict`, {}, {
                headers: { Authorization: `Bearer ${token}` },
            })
            await loadPortfolioData()
        } catch (error: any) {
            const msg =
                error.response?.data?.error ||
                error.message ||
                'Could not generate predictions. Is the ML service running on port 8000?'
            setPredictError(msg)
            console.error('Error generating predictions:', error)
        } finally {
            setPredictLoading(false)
        }
    }

    const handleAddTransaction = async (e: React.FormEvent) => {
        e.preventDefault()
        setTxnError('')
        const qty = Number(quantity)
        const buy = Number(purchasePrice)
        if (!symbol.trim()) {
            setTxnError('Enter a symbol')
            return
        }
        if (!Number.isFinite(qty) || qty <= 0) {
            setTxnError('Quantity must be a positive number')
            return
        }
        if (!Number.isFinite(buy) || buy <= 0) {
            setTxnError('Purchase price must be a positive number')
            return
        }
        let optionalCurrent: number | undefined
        if (currentPrice.trim() !== '') {
            optionalCurrent = Number(currentPrice)
            if (!Number.isFinite(optionalCurrent) || optionalCurrent <= 0) {
                setTxnError('Current price must be a positive number')
                return
            }
        }

        setTxnLoading(true)
        try {
            const token = localStorage.getItem('token')
            const body: Record<string, unknown> = {
                assetSymbol: symbol.trim().toUpperCase(),
                quantity: qty,
                purchasePrice: buy,
            }
            if (optionalCurrent !== undefined) body.currentPrice = optionalCurrent

            await apiClient.post(`/portfolio/${id}/transaction`, body, {
                headers: { Authorization: `Bearer ${token}` },
            })
            setSymbol('')
            setQuantity('')
            setPurchasePrice('')
            setCurrentPrice('')
            setShowTxnForm(false)
            await loadPortfolioData()
        } catch (error: any) {
            setTxnError(error.response?.data?.error || 'Failed to add asset')
        } finally {
            setTxnLoading(false)
        }
    }

    const handleCsvSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        e.target.value = ''
        if (!file || !id) return
        setCsvMessage('')
        setCsvImporting(true)
        try {
            const fd = new FormData()
            fd.append('file', file)
            const { data } = await apiClient.post<{
                added: number
                errors: string[]
                portfolio: unknown
            }>(`/portfolio/${id}/import-csv`, fd)
            let msg = `Imported ${data.added} position(s).`
            if (data.errors?.length) {
                msg += ` Notes: ${data.errors.slice(0, 4).join(' · ')}`
                if (data.errors.length > 4) msg += ' …'
            }
            setCsvMessage(msg)
            await loadPortfolioData()
        } catch (error: any) {
            setCsvMessage(error.response?.data?.error || 'CSV import failed')
        } finally {
            setCsvImporting(false)
        }
    }

    if (loading) return <div className="loading">Loading…</div>
    if (!portfolio) {
        return (
            <div className="message-screen">
                <p>Portfolio not found.</p>
                <button type="button" className="btn-primary" onClick={() => navigate('/dashboard')}>
                    Back to dashboard
                </button>
            </div>
        )
    }

    return (
        <div className="portfolio-detail">
            <button onClick={() => navigate('/dashboard')} className="btn-back">
                ← Back
            </button>

            <header className="detail-hero">
                <h1>{portfolio.name}</h1>
                <div className="detail-hero-actions">
                    <button
                        type="button"
                        onClick={handleGeneratePredictions}
                        className="btn-primary"
                        disabled={predictLoading || !portfolio.transactions?.length}
                    >
                        {predictLoading ? 'Generating…' : 'Generate Predictions'}
                    </button>
                </div>
            </header>
            {predictError && <div className="detail-banner detail-banner--error">{predictError}</div>}
            <p className="detail-ml-hint">
                Predictions use <strong>live Yahoo Finance</strong> daily prices (via the ML service). Run{' '}
                <code>python -m uvicorn main:app --reload --port 8000</code> in <code>ml-service</code> and set{' '}
                <code>ML_SERVICE_URL=http://localhost:8000</code> in the backend <code>.env</code>. If live data
                fails for a symbol, your entered purchase/current prices are used as a fallback.
            </p>

            <section className="transactions-section">
                <div className="transactions-section-head">
                    <h2>Assets ({portfolio.transactions?.length || 0})</h2>
                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => {
                            setShowTxnForm((v) => !v)
                            setTxnError('')
                        }}
                    >
                        {showTxnForm ? 'Close form' : '+ Add asset'}
                    </button>
                </div>

                {showTxnForm && (
                    <form className="transaction-form" onSubmit={handleAddTransaction}>
                        <div className="transaction-form-grid">
                            <div className="form-field">
                                <label htmlFor="txn-symbol">Symbol</label>
                                <input
                                    id="txn-symbol"
                                    value={symbol}
                                    onChange={(e) => setSymbol(e.target.value)}
                                    placeholder="e.g. AAPL"
                                    autoComplete="off"
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="txn-qty">Quantity</label>
                                <input
                                    id="txn-qty"
                                    type="number"
                                    min={0}
                                    step="any"
                                    value={quantity}
                                    onChange={(e) => setQuantity(e.target.value)}
                                    placeholder="10"
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="txn-buy">Purchase price ($)</label>
                                <input
                                    id="txn-buy"
                                    type="number"
                                    min={0}
                                    step="any"
                                    value={purchasePrice}
                                    onChange={(e) => setPurchasePrice(e.target.value)}
                                    placeholder="150"
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="txn-cur">Current price ($) — optional</label>
                                <input
                                    id="txn-cur"
                                    type="number"
                                    min={0}
                                    step="any"
                                    value={currentPrice}
                                    onChange={(e) => setCurrentPrice(e.target.value)}
                                    placeholder="Same as purchase if empty"
                                />
                            </div>
                        </div>
                        {txnError && <div className="detail-inline-error">{txnError}</div>}
                        <button type="submit" className="btn-primary" disabled={txnLoading}>
                            {txnLoading ? 'Saving…' : 'Add asset'}
                        </button>
                    </form>
                )}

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
                    <p className="empty">
                        No assets yet. Use <strong>+ Add asset</strong> above to add your first holding.
                    </p>
                )}

                <div className="csv-import-panel">
                    <h3 className="csv-import-title">Import from CSV</h3>
                    <p className="csv-import-desc">
                        Upload an export from another broker or spreadsheet. First row must be headers. Recognized
                        columns include{' '}
                        <code>Symbol</code> / <code>Ticker</code>, <code>Quantity</code> / <code>Shares</code>,{' '}
                        <code>Purchase price</code> / <code>Cost basis</code> / <code>Avg cost</code>, and optional{' '}
                        <code>Current price</code> / <code>Market price</code>.
                    </p>
                    <input
                        ref={csvInputRef}
                        type="file"
                        accept=".csv,text/csv"
                        className="csv-file-input"
                        onChange={handleCsvSelected}
                    />
                    <button
                        type="button"
                        className="btn-secondary csv-import-btn"
                        disabled={csvImporting}
                        onClick={() => csvInputRef.current?.click()}
                    >
                        {csvImporting ? 'Importing…' : 'Choose CSV file'}
                    </button>
                    {csvMessage && <p className="csv-import-message">{csvMessage}</p>}
                </div>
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
                                {pred.dataSource && pred.dataSource !== 'unknown' && (
                                    <p className="pred-source">
                                        Data:{' '}
                                        {String(pred.dataSource)
                                            .replace(/_/g, ' ')
                                            .replace(/\b\w/g, (c: string) => c.toUpperCase())}
                                    </p>
                                )}
                                <span className="risk-badge">{pred.riskLevel}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="empty">
                        No predictions yet. Add at least one asset, ensure the ML service is running on port
                        8000, then click <strong>Generate Predictions</strong>.
                    </p>
                )}
            </section>
        </div>
    )
}
