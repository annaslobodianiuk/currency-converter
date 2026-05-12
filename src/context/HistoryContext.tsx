import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { ConversionHistoryItem } from '../models/ConversionHistoryItem';
import {
    addHistoryItemToStorage,
    deleteHistoryItemById,
    getHistoryList,
} from '../storage/historyStorage';

type HistoryContextType = {
    history: ConversionHistoryItem[];
    addHistoryItem: (item: ConversionHistoryItem) => Promise<void>;
    removeHistoryItem: (id: number) => Promise<void>;
};

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export function HistoryProvider({ children }: { children: ReactNode }) {
    const [history, setHistory] = useState<ConversionHistoryItem[]>([]);

    useEffect(() => {
        loadHistory();
    }, []);

    const loadHistory = async () => {
        const storedHistory = await getHistoryList();
        setHistory(storedHistory);
    };

    const addHistoryItem = async (item: ConversionHistoryItem) => {
        await addHistoryItemToStorage(item);
        const updated = await getHistoryList();
        setHistory(updated);
    };

    const removeHistoryItem = async (id: number) => {
        await deleteHistoryItemById(id);
        setHistory((prev) => prev.filter((item) => item.id !== id));
    };

    return (
        <HistoryContext.Provider value={{ history, addHistoryItem, removeHistoryItem }}>
            {children}
        </HistoryContext.Provider>
    );
}

export function useHistoryContext() {
    const context = useContext(HistoryContext);

    if (!context) {
        throw new Error('useHistoryContext must be used inside HistoryProvider');
    }

    return context;
}