import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ConverterScreen from '../src/screens/ConverterScreen';

const mockNavigate = jest.fn();
const mockAddHistoryItem = jest.fn();

jest.mock('../src/context/HistoryContext', () => ({
    useHistoryContext: () => ({
        history: [],
        addHistoryItem: mockAddHistoryItem,
        removeHistoryItem: jest.fn(),
    }),
}));

jest.mock('../src/context/RatesContext', () => ({
    useRatesContext: () => ({
        rates: [
            { cc: 'USD', txt: 'Долар США', rate: 41.2, exchangedate: '17.04.2026' },
            { cc: 'EUR', txt: 'Євро', rate: 44.7, exchangedate: '17.04.2026' },
            { cc: 'PLN', txt: 'Польський злотий', rate: 10.4, exchangedate: '17.04.2026' },
        ],
        loading: false,
        error: '',
        refreshRates: jest.fn(),
    }),
}));

describe('ConverterScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('показує базові елементи екрана', () => {
        const { getByText, getByPlaceholderText } = render(
            <ConverterScreen navigation={{ navigate: mockNavigate }} />
        );

        expect(getByText('Конвертер валют')).toBeTruthy();
        expect(getByPlaceholderText('Наприклад: 150')).toBeTruthy();
        expect(getByText('Конвертувати')).toBeTruthy();
        expect(getByText('Перейти до історії')).toBeTruthy();
    });

    test('обчислює результат конвертації після натискання', () => {
        const { getByText, getByPlaceholderText } = render(
            <ConverterScreen navigation={{ navigate: mockNavigate }} />
        );

        fireEvent.changeText(getByPlaceholderText('Наприклад: 150'), '10');
        fireEvent.press(getByText('Конвертувати'));

        expect(getByText('412.00 UAH')).toBeTruthy();
    });

    test('показує помилку для некоректної суми', () => {
        const { getByText, getByPlaceholderText } = render(
            <ConverterScreen navigation={{ navigate: mockNavigate }} />
        );

        fireEvent.changeText(getByPlaceholderText('Наприклад: 150'), '0');
        fireEvent.press(getByText('Конвертувати'));

        expect(getByText('Введіть коректну суму або дочекайтесь курсів')).toBeTruthy();
    });

    test('переходить на екран історії', () => {
        const { getByText } = render(
            <ConverterScreen navigation={{ navigate: mockNavigate }} />
        );

        fireEvent.press(getByText('Перейти до історії'));

        expect(mockNavigate).toHaveBeenCalledWith('History');
    });
});