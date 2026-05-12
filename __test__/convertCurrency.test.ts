import { convertCurrency } from '../src/utils/convertCurrency';
import { Currency } from '../src/models/Currency';

const currencies = [
    new Currency(1, 'USD', 'US Dollar', 41.2, true, new Date('2026-04-17')),
    new Currency(2, 'EUR', 'Euro', 44.7, true, new Date('2026-04-17')),
    new Currency(3, 'PLN', 'Polish Zloty', 10.4, false, new Date('2026-04-17')),
];

describe('convertCurrency', () => {
    test('повертає ту саму суму, якщо валюти однакові', () => {
        expect(convertCurrency(100, 'USD', 'USD', currencies)).toBe(100);
    });

    test('конвертує з USD в UAH', () => {
        expect(convertCurrency(10, 'USD', 'UAH', currencies)).toBe(412);
    });

    test('конвертує з UAH в EUR', () => {
        const result = convertCurrency(447, 'UAH', 'EUR', currencies);
        expect(result).toBeCloseTo(10, 2);
    });

    test('конвертує між іноземними валютами через UAH', () => {
        const result = convertCurrency(10, 'USD', 'EUR', currencies);
        expect(result).toBeCloseTo(9.22, 2);
    });

    test('повертає null для некоректної суми', () => {
        expect(convertCurrency(0, 'USD', 'EUR', currencies)).toBeNull();
        expect(convertCurrency(-5, 'USD', 'EUR', currencies)).toBeNull();
    });

    test('повертає null для невідомої валюти', () => {
        expect(convertCurrency(100, 'ABC', 'EUR', currencies)).toBeNull();
    });
});