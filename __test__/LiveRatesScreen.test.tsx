import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import LiveRatesScreen from '../src/screens/LiveRatesScreen';

const mockSendPing = jest.fn();
const mockSimulateConnectionLost = jest.fn();

jest.mock('../src/context/SocketRatesContext', () => ({
    useSocketRatesContext: () => ({
        connectionState: 'Connected',
        liveRates: [
            {
                currency: 'USD',
                rate: 41.25,
                changedAt: new Date('2026-04-28T12:00:00.000Z'),
            },
        ],
        events: [],
        connect: jest.fn(),
        disconnect: jest.fn(),
        sendPing: mockSendPing,
        simulateConnectionLost: mockSimulateConnectionLost,
    }),
}));

describe('LiveRatesScreen', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('показує стан WebSocket і live курс', () => {
        const { getByText } = render(<LiveRatesScreen />);

        expect(getByText('Live курси валют')).toBeTruthy();
        expect(getByText('Connected')).toBeTruthy();
        expect(getByText('USD')).toBeTruthy();
        expect(getByText('41.25 грн')).toBeTruthy();
    });

    test('викликає sendPing', () => {
        const { getByText } = render(<LiveRatesScreen />);

        fireEvent.press(getByText('Надіслати ping'));

        expect(mockSendPing).toHaveBeenCalled();
    });

    test('викликає simulateConnectionLost', () => {
        const { getByText } = render(<LiveRatesScreen />);

        fireEvent.press(getByText('Імітувати розрив'));

        expect(mockSimulateConnectionLost).toHaveBeenCalled();
    });
});