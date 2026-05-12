import {
    addHistoryItemToStorage,
    deleteHistoryItemById,
    getHistoryItemById,
    getHistoryList,
    saveHistoryList,
} from '../src/storage/historyStorage';
import { ConversionHistoryItem } from '../src/models/ConversionHistoryItem';

describe('historyStorage', () => {
    test('додає і читає історію', async () => {
        const item = new ConversionHistoryItem(
            1,
            'USD',
            'UAH',
            100,
            4120,
            true,
            new Date('2026-04-20')
        );

        await saveHistoryList([]);
        await addHistoryItemToStorage(item);

        const items = await getHistoryList();

        expect(items).toHaveLength(1);
        expect(items[0].fromCode).toBe('USD');
    });

    test('читає один запис за id', async () => {
        const item = new ConversionHistoryItem(
            2,
            'EUR',
            'UAH',
            50,
            2235,
            true,
            new Date('2026-04-20')
        );

        await saveHistoryList([item]);

        const found = await getHistoryItemById(2);

        expect(found).not.toBeNull();
        expect(found?.toCode).toBe('UAH');
    });

    test('видаляє запис з історії', async () => {
        const item = new ConversionHistoryItem(
            3,
            'PLN',
            'UAH',
            100,
            1040,
            true,
            new Date('2026-04-20')
        );

        await saveHistoryList([item]);
        await deleteHistoryItemById(3);

        const items = await getHistoryList();

        expect(items).toHaveLength(0);
    });
});