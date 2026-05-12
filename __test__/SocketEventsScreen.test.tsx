import React from 'react';
import { render } from '@testing-library/react-native';
import SocketEventsScreen from '../src/screens/SocketEventsScreen';

jest.mock('../src/context/SocketRatesContext', () => ({
    useSocketRatesContext: () => ({
        connectionState: 'Connected',
        liveRates: [],
        events: [
            {
                id: 1,
                type: 'RATE_UPDATED',
                currency: 'EUR',
                rate: 44.7,
                message: 'Курс EUR оновлено до 44.7 грн',
                changedAt: new Date('2026-04-28T12:00:00.000Z'),
            },
        ],
        connect: jest.fn(),
        disconnect: jest.fn(),
        sendPing: jest.fn(),
        simulateConnectionLost: jest.fn(),
    }),
}));

describe('SocketEventsScreen', () => {
    test('показує журнал WebSocket-подій', () => {
        const { getByText } = render(<SocketEventsScreen />);

        expect(getByText('Журнал WebSocket-подій')).toBeTruthy();
        expect(getByText('Стан з’єднання: Connected')).toBeTruthy();
        expect(getByText('RATE_UPDATED')).toBeTruthy();
        expect(getByText('Курс EUR оновлено до 44.7 грн')).toBeTruthy();
    });
});