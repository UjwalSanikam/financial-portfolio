import { useState } from 'react'
import apiClient from '../services/api'
import '../styles/components.css'

interface PortfolioFormProps {
    onSuccess: () => void
}

export default function PortfolioForm({ onSuccess }: PortfolioFormProps) {
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setLoading(true)

        try {
            const token = localStorage.getItem('token')
            await apiClient.post(
                '/portfolio',
                { name, description },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setName('')
            setDescription('')
            onSuccess()
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error creating portfolio')
        } finally {
            setLoading(false)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="portfolio-form">
            <div className="form-group">
                <label>Portfolio Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g., Tech Stocks 2026"
                    required
                />
            </div>

            <div className="form-group">
                <label>Description (Optional)</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your investment strategy..."
                    rows={3}
                />
            </div>

            {error && <div className="error-message">{error}</div>}

            <button type="submit" disabled={loading} className="btn-primary">
                {loading ? 'Creating...' : 'Create Portfolio'}
            </button>
        </form>
    )
}
