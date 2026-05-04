import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../services/api'
import PortfolioForm from '../components/PortfolioForm'
import PortfolioList from '../components/PortfolioList'
import '../styles/dashboard.css'

export default function DashboardPage() {
    const [portfolios, setPortfolios] = useState([])
    const [user, setUser] = useState<any>(null)
    const [loading, setLoading] = useState(true)
    const [showForm, setShowForm] = useState(false)
    const navigate = useNavigate()

    useEffect(() => {
        const userData = localStorage.getItem('user')
        if (!userData) {
            navigate('/login')
            return
        }
        setUser(JSON.parse(userData))
        loadPortfolios()
    }, [navigate])

    const loadPortfolios = async () => {
        try {
            const token = localStorage.getItem('token')
            const response = await apiClient.get('/portfolio', {
                headers: { Authorization: `Bearer ${token}` },
            })
            setPortfolios(response.data)
        } catch (error) {
            console.error('Error loading portfolios:', error)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = () => {
        localStorage.removeItem('token')
        localStorage.removeItem('user')
        navigate('/login')
    }

    const handlePortfolioCreated = () => {
        loadPortfolios()
        setShowForm(false)
    }

    if (loading) {
        return <div className="loading">Loading...</div>
    }

    return (
        <div className="dashboard">
            <header className="dashboard-header">
                <div>
                    <h1>Welcome, {user?.name}</h1>
                    <p>Financial Portfolio Risk & Anomaly Detector</p>
                </div>
                <button onClick={handleLogout} className="btn-logout">
                    Logout
                </button>
            </header>

            <main className="dashboard-main">
                <section className="portfolios-section">
                    <div className="section-header">
                        <h2>Your Portfolios</h2>
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="btn-primary"
                        >
                            {showForm ? 'Cancel' : '+ New Portfolio'}
                        </button>
                    </div>

                    {showForm && (
                        <PortfolioForm onSuccess={handlePortfolioCreated} />
                    )}

                    {portfolios.length === 0 ? (
                        <div className="empty-state">
                            <p>No portfolios yet. Create one to get started!</p>
                        </div>
                    ) : (
                        <PortfolioList portfolios={portfolios} />
                    )}
                </section>
            </main>
        </div>
    )
}
