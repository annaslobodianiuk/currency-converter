import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from '../storage/storageKeys';

export type RateItem = {
    txt: string;
    rate: number;
    cc: string;
    exchangedate: string;
};

export async function fetchTodayRatesFromApi(): Promise<RateItem[]> {
    const response = await fetch(
        'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchangenew?json'
    );

    if (!response.ok) {
        throw new Error('Не вдалося отримати курси валют');
    }

    const data: RateItem[] = await response.json();

    const filtered = data.filter((item) =>
        ['USD', 'EUR', 'PLN', 'GBP', 'CZK'].includes(item.cc)
    );

    await AsyncStorage.setItem(
        STORAGE_KEYS.RATES_CACHE,
        JSON.stringify(filtered)
    );

    return filtered;
}

export async function getCachedRates(): Promise<RateItem[]> {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.RATES_CACHE);
    if (!raw) {
        return [];
    }
    return JSON.parse(raw);
}