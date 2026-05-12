import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import RulesListScreen from '../src/screens/RulesListScreen';

const mockNavigate = jest.fn();
const mockRefreshRules = jest.fn();
const mockRemoveRule = jest.fn();

jest.mock('../src/context/RulesContext', () => ({
    useRulesContext: () => ({
        rules: [
            {
                id: 1,
                title: 'Стандартне правило USD → UAH',
                minAmount: 10,
                feePercent: 1.5,
                isActive: true,
                createdAt: new Date('2026-04-10'),
                syncStatus: 'synced',
            },
            {
                id: 2,
                title: 'Пільгове правило EUR → UAH',
                minAmount: 20,
                feePercent: 1.0,
                isActive: true,
                createdAt: new Date('2026-04-11'),
                syncStatus: 'synced',
            },
        ],
        loading: false,
        refreshing: false,
        error: '',
        successMessage: '',
        refreshRules: mockRefreshRules,
        getRule: jest.fn(),
        removeRule: mockRemoveRule,
    }),
}));

describe('RulesListScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('показує список правил', () => {
        const { getByText } = render(
            <RulesListScreen navigation={{ navigate: mockNavigate } as any} route={{} as any} />
        );

        expect(getByText('Правила конвертації')).toBeTruthy();
        expect(getByText('Стандартне правило USD → UAH')).toBeTruthy();
        expect(getByText('Пільгове правило EUR → UAH')).toBeTruthy();
    });

    test('переходить на деталі правила', () => {
        const { getByText } = render(
            <RulesListScreen navigation={{ navigate: mockNavigate } as any} route={{} as any} />
        );

        fireEvent.press(getByText('Стандартне правило USD → UAH'));

        expect(mockNavigate).toHaveBeenCalledWith('RuleDetails', { ruleId: 1 });
    });

    test('викликає оновлення правил', () => {
        const { getByText } = render(
            <RulesListScreen navigation={{ navigate: mockNavigate } as any} route={{} as any} />
        );

        fireEvent.press(getByText('Оновити правила'));

        expect(mockRefreshRules).toHaveBeenCalled();
    });

    test('викликає видалення правила', () => {
        const { getAllByText } = render(
            <RulesListScreen navigation={{ navigate: mockNavigate } as any} route={{} as any} />
        );

        fireEvent.press(getAllByText('Видалити правило')[0]);

        expect(mockRemoveRule).toHaveBeenCalledWith(1);
    });
});