import { useNavigate } from 'react-router-dom'
import '../styles/components.css'

interface Portfolio {
    _id: string
    name: string
    description?: string
    transactions: any[]
}

interface PortfolioListProps {
    portfolios: Portfolio[]
}

export default function PortfolioList({ portfolios }: PortfolioListProps) {
    const navigate = useNavigate()

    return (
        <div className="portfolio-list">
            {portfolios.map((portfolio) => (
                <div key={portfolio._id} className="portfolio-card">
                    <div className="portfolio-header">
                        <h3>{portfolio.name}</h3>
                        <span className="transaction-count">{portfolio.transactions?.length || 0} assets</span>
                    </div>
                    {portfolio.description && <p className="description">{portfolio.description}</p>}
                    <button
                        onClick={() => navigate(`/portfolio/${portfolio._id}`)}
                        className="btn-secondary"
                    >
                        View Details
                    </button>
                </div>
            ))}
        </div>
    )
}
