import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './storageKeys';
import { ConversionRule } from '../models/ConversionRule';

export async function saveRulesList(
    rules: ConversionRule[]
): Promise<void> {
    await AsyncStorage.setItem(
        STORAGE_KEYS.RULES,
        JSON.stringify(
            rules.map((rule) => ({
                ...rule,
                createdAt: rule.createdAt.toISOString(),
            }))
        )
    );
}

export async function getRulesList(): Promise<ConversionRule[]> {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.RULES);

    if (!raw) {
        return [];
    }

    const parsed = JSON.parse(raw);

    return parsed.map(
        (item: any) =>
            new ConversionRule(
                item.id,
                item.title,
                item.minAmount,
                item.feePercent,
                item.isActive,
                new Date(item.createdAt),
                item.syncStatus ?? 'synced'
            )
    );
}

export async function getRuleById(id: number): Promise<ConversionRule | null> {
    const rules = await getRulesList();
    return rules.find((rule) => rule.id === id) ?? null;
}

export async function saveRule(rule: ConversionRule): Promise<void> {
    const rules = await getRulesList();
    const existingIndex = rules.findIndex((item) => item.id === rule.id);

    if (existingIndex >= 0) {
        rules[existingIndex] = rule;
    } else {
        rules.push(rule);
    }

    await saveRulesList(rules);
}

export async function deleteRuleById(id: number): Promise<void> {
    const rules = await getRulesList();
    const updated = rules.filter((rule) => rule.id !== id);
    await saveRulesList(updated);
}