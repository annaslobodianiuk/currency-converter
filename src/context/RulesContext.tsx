import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ConversionRule } from '../models/ConversionRule';
import { RulesRepository } from '../repositories/RulesRepository';

type RulesContextType = {
    rules: ConversionRule[];
    loading: boolean;
    refreshing: boolean;
    error: string;
    successMessage: string;
    refreshRules: () => Promise<void>;
    getRule: (id: number) => Promise<ConversionRule | null>;
    removeRule: (id: number) => Promise<void>;
};

const RulesContext = createContext<RulesContextType | undefined>(undefined);

const repository = new RulesRepository();

export function RulesProvider({ children }: { children: ReactNode }) {
    const [rules, setRules] = useState<ConversionRule[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    const loadRules = async () => {
        try {
            setLoading(true);
            setError('');
            const data = await repository.getAll();
            setRules(data);
        } catch (e) {
            setError('Не вдалося завантажити правила');
        } finally {
            setLoading(false);
        }
    };

    const refreshRules = async () => {
        try {
            setRefreshing(true);
            setError('');
            setSuccessMessage('');

            await repository.refreshFromApi();
            const updated = await repository.getAll();

            setRules(updated);
            setSuccessMessage('Правила оновлено');
        } catch (e) {
            setError('Не вдалося оновити правила');
        } finally {
            setRefreshing(false);

            setTimeout(() => {
                setSuccessMessage('');
            }, 2000);
        }
    };

    const getRule = async (id: number) => {
        return await repository.getById(id);
    };

    const removeRule = async (id: number) => {
        await repository.delete(id);
        setRules((prev) => prev.filter((rule) => rule.id !== id));
    };

    useEffect(() => {
        loadRules();
    }, []);

    return (
        <RulesContext.Provider
            value={{
                rules,
                loading,
                refreshing,
                error,
                successMessage,
                refreshRules,
                getRule,
                removeRule,
            }}
        >
            {children}
        </RulesContext.Provider>
    );
}

export function useRulesContext() {
    const context = useContext(RulesContext);

    if (!context) {
        throw new Error('useRulesContext must be used inside RulesProvider');
    }

    return context;
}