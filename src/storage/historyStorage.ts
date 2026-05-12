import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './storageKeys';
import { ConversionHistoryItem } from '../models/ConversionHistoryItem';

export async function saveHistoryList(
    items: ConversionHistoryItem[]
): Promise<void> {
    await AsyncStorage.setItem(
        STORAGE_KEYS.HISTORY,
        JSON.stringify(
            items.map((item) => ({
                ...item,
                createdAt: item.createdAt.toISOString(),
            }))
        )
    );
}

export async function getHistoryList(): Promise<ConversionHistoryItem[]> {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.HISTORY);

    if (!raw) {
        return [];
    }

    const parsed = JSON.parse(raw);

    return parsed.map(
        (item: any) =>
            new ConversionHistoryItem(
                item.id,
                item.fromCode,
                item.toCode,
                item.amount,
                item.result,
                item.isSuccessful,
                new Date(item.createdAt)
            )
    );
}

export async function getHistoryItemById(
    id: number
): Promise<ConversionHistoryItem | null> {
    const items = await getHistoryList();
    return items.find((item) => item.id === id) ?? null;
}

export async function addHistoryItemToStorage(
    item: ConversionHistoryItem
): Promise<void> {
    const items = await getHistoryList();
    const updated = [item, ...items];
    await saveHistoryList(updated);
}

export async function deleteHistoryItemById(id: number): Promise<void> {
    const items = await getHistoryList();
    const updated = items.filter((item) => item.id !== id);
    await saveHistoryList(updated);
}

export async function clearHistory(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.HISTORY);
}