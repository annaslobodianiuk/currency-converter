import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { fetchTodayRatesFromApi, getCachedRates, RateItem } from '../api/ratesApi';

type RatesContextType = {
    rates: RateItem[];
    loading: boolean;
    error: string;
    refreshRates: () => Promise<void>;
};

const RatesContext = createContext<RatesContextType | undefined>(undefined);

export function RatesProvider({ children }: { children: ReactNode }) {
    const [rates, setRates] = useState<RateItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const refreshRates = async () => {
        try {
            setLoading(true);
            setError('');

            const freshRates = await fetchTodayRatesFromApi();
            setRates(freshRates);
        } catch (e) {
            const cached = await getCachedRates();

            if (cached.length > 0) {
                setRates(cached);
                setError('Немає мережі. Показано збережені курси.');
            } else {
                setError('Помилка завантаження курсів');
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        refreshRates();
    }, []);

    return (
        <RatesContext.Provider value={{ rates, loading, error, refreshRates }}>
            {children}
        </RatesContext.Provider>
    );
}

export function useRatesContext() {
    const context = useContext(RatesContext);

    if (!context) {
        throw new Error('useRatesContext must be used inside RatesProvider');
    }

    return context;
}