import { FakeCurrencySocket } from '../src/socket/FakeCurrencySocket';

describe('FakeCurrencySocket', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test('відкриває з’єднання', () => {
        const socket = new FakeCurrencySocket();
        const stateHandler = jest.fn();

        socket.onStateChange(stateHandler);
        socket.connect();

        jest.advanceTimersByTime(500);

        expect(stateHandler).toHaveBeenCalledWith('open');
    });

    test('надсилає повідомлення кожні 3 секунди', () => {
        const socket = new FakeCurrencySocket();
        const messageHandler = jest.fn();

        socket.onMessage(messageHandler);
        socket.connect();

        jest.advanceTimersByTime(500);
        jest.advanceTimersByTime(3000);

        expect(messageHandler).toHaveBeenCalledTimes(1);

        const message = JSON.parse(messageHandler.mock.calls[0][0]);

        expect(message.type).toBe('RATE_UPDATED');
        expect(message.currency).toBeTruthy();
        expect(message.rate).toBeGreaterThan(0);
        expect(message.changedAt).toBeTruthy();
    });

    test('закриває з’єднання', () => {
        const socket = new FakeCurrencySocket();
        const stateHandler = jest.fn();

        socket.onStateChange(stateHandler);
        socket.connect();

        jest.advanceTimersByTime(500);

        socket.disconnect();

        expect(stateHandler).toHaveBeenCalledWith('close');
    });

    test('імітує розрив з’єднання', () => {
        const socket = new FakeCurrencySocket();
        const stateHandler = jest.fn();

        socket.onStateChange(stateHandler);
        socket.connect();

        jest.advanceTimersByTime(500);

        socket.simulateConnectionLost();

        expect(stateHandler).toHaveBeenCalledWith('error');
    });
});