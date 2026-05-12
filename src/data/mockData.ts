import { Currency } from '../models/Currency';
import { ConversionRule } from '../models/ConversionRule';
import { ConversionHistoryItem } from '../models/ConversionHistoryItem';

export const currencies: Currency[] = [
    new Currency(1, 'USD', 'US Dollar', 41.2, true, new Date('2026-04-17')),
    new Currency(2, 'EUR', 'Euro', 44.7, true, new Date('2026-04-17')),
    new Currency(3, 'PLN', 'Polish Zloty', 10.4, false, new Date('2026-04-17')),
];

export const rules: ConversionRule[] = [
    new ConversionRule(1, 'Стандартне правило для USD → UAH', 10, 1.5, true, new Date('2026-04-10')),
    new ConversionRule(2, 'Пільгове правило для EUR → UAH', 20, 1.0, true, new Date('2026-04-11')),
    new ConversionRule(3, 'Архівне правило для PLN → UAH', 5, 2.2, false, new Date('2026-03-28')),
];

export const historyItems: ConversionHistoryItem[] = [
    new ConversionHistoryItem(1, 'USD', 'UAH', 100, 4120, true, new Date('2026-04-15')),
    new ConversionHistoryItem(2, 'EUR', 'UAH', 50, 2235, true, new Date('2026-04-16')),
    new ConversionHistoryItem(3, 'PLN', 'UAH', 200, 2080, false, new Date('2026-04-16')),
];