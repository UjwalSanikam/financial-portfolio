import { create } from 'zustand';

interface PortfolioStore {
    portfolio: any;
    loading: boolean;
    error: string | null;
    setPortfolio: (portfolio: any) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

export const usePortfolioStore = create<PortfolioStore>((set) => ({
    portfolio: null,
    loading: false,
    error: null,
    setPortfolio: (portfolio) => set({ portfolio }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));
