import { Currency } from '../src/models/Currency';

describe('Currency model', () => {
    test('створює об’єкт валюти з правильними полями', () => {
        const date = new Date('2026-04-17');

        const currency = new Currency(
            1,
            'USD',
            'US Dollar',
            41.2,
            true,
            date
        );

        expect(currency.id).toBe(1);
        expect(currency.code).toBe('USD');
        expect(currency.name).toBe('US Dollar');
        expect(currency.rateToUAH).toBe(41.2);
        expect(currency.isPopular).toBe(true);
        expect(currency.updatedAt).toBe(date);
    });
});