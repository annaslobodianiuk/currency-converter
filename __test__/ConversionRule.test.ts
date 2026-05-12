import { ConversionRule } from '../src/models/ConversionRule';

describe('ConversionRule model', () => {
    test('створює правило конвертації з правильними полями', () => {
        const date = new Date('2026-04-10');

        const rule = new ConversionRule(
            1,
            'Стандартне правило',
            10,
            1.5,
            true,
            date
        );

        expect(rule.id).toBe(1);
        expect(rule.title).toBe('Стандартне правило');
        expect(rule.minAmount).toBe(10);
        expect(rule.feePercent).toBe(1.5);
        expect(rule.isActive).toBe(true);
        expect(rule.createdAt).toBe(date);
    });
});