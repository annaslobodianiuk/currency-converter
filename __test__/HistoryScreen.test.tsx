import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import HistoryScreen from '../src/screens/HistoryScreen';

jest.mock('../src/context/HistoryContext', () => ({
    useHistoryContext: () => ({
        history: [
            {
                id: 1,
                fromCode: 'USD',
                toCode: 'UAH',
                amount: 100,
                result: 4120,
                isSuccessful: true,
                createdAt: new Date('2026-04-15'),
            },
        ],
        removeHistoryItem: jest.fn(),
    }),
}));

describe('HistoryScreen', () => {
    test('показує записи історії', () => {
        const { getByText } = render(<HistoryScreen />);

        expect(getByText('Історія конвертацій')).toBeTruthy();
        expect(getByText('USD → UAH')).toBeTruthy();
        expect(getByText('Сума: 100')).toBeTruthy();
        expect(getByText('Результат: 4120')).toBeTruthy();
    });

    test('має кнопку видалення транзакції', () => {
        const { getByText } = render(<HistoryScreen />);
        expect(getByText('Видалити транзакцію')).toBeTruthy();
    });
});