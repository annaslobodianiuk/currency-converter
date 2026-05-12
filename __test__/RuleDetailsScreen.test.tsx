import React from 'react';
import { render, waitFor } from '@testing-library/react-native';
import RuleDetailsScreen from '../src/screens/RuleDetailsScreen';

const mockGetRule = jest.fn();

jest.mock('../src/context/RulesContext', () => ({
    useRulesContext: () => ({
        getRule: mockGetRule,
    }),
}));

describe('RuleDetailsScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('показує деталі вибраного правила', async () => {
        mockGetRule.mockResolvedValue({
            id: 1,
            title: 'Стандартне правило USD → UAH',
            minAmount: 10,
            feePercent: 1.5,
            isActive: true,
            createdAt: new Date('2026-04-10'),
            syncStatus: 'synced',
        });

        const { getByText } = render(
            <RuleDetailsScreen
                route={{ params: { ruleId: 1 } } as any}
                navigation={{} as any}
            />
        );

        await waitFor(() => {
            expect(getByText('Стандартне правило USD → UAH')).toBeTruthy();
        });

        expect(getByText('Мінімальна сума: 10')).toBeTruthy();
        expect(getByText('Комісія: 1.5%')).toBeTruthy();
        expect(getByText('Активне: Так')).toBeTruthy();
        expect(getByText('Sync status: synced')).toBeTruthy();
    });

    test('показує повідомлення, якщо правило не знайдено', async () => {
        mockGetRule.mockResolvedValue(null);

        const { getByText } = render(
            <RuleDetailsScreen
                route={{ params: { ruleId: 999 } } as any}
                navigation={{} as any}
            />
        );

        await waitFor(() => {
            expect(getByText('Правило не знайдено')).toBeTruthy();
        });
    });
});