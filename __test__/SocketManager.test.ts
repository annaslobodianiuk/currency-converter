import { SocketManager } from '../src/socket/SocketManager';

describe('SocketManager', () => {
    beforeEach(() => {
        jest.useFakeTimers();
        jest.clearAllTimers();
    });

    afterEach(() => {
        jest.useRealTimers();
    });

    test('переходить у Connecting і Connected', () => {
        const manager = new SocketManager();
        const stateHandler = jest.fn();

        manager.onStateChange(stateHandler);
        manager.connect('mock://currency-rates');

        expect(stateHandler).toHaveBeenCalledWith('Connecting');

        jest.advanceTimersByTime(500);

        expect(stateHandler).toHaveBeenCalledWith('Connected');
    });

    test('парсить JSON-повідомлення у модель події', () => {
        const manager = new SocketManager();
        const messageHandler = jest.fn();

        manager.onMessage(messageHandler);
        manager.connect('mock://currency-rates');

        jest.advanceTimersByTime(500);
        jest.advanceTimersByTime(3000);

        expect(messageHandler).toHaveBeenCalledTimes(1);

        const event = messageHandler.mock.calls[0][0];

        expect(event.type).toBe('RATE_UPDATED');
        expect(event.currency).toBeTruthy();
        expect(event.rate).toBeGreaterThan(0);
        expect(event.changedAt).toBeInstanceOf(Date);
    });

    test('робить reconnect після розриву', () => {
        const manager = new SocketManager();
        const stateHandler = jest.fn();

        manager.onStateChange(stateHandler);
        manager.connect('mock://currency-rates');

        jest.advanceTimersByTime(500);

        manager.simulateConnectionLost();

        expect(stateHandler).toHaveBeenCalledWith('Reconnecting');

        jest.advanceTimersByTime(1500);
        jest.advanceTimersByTime(500);

        expect(stateHandler).toHaveBeenCalledWith('Connected');
    });

    test('disconnect переводить стан у Disconnected', () => {
        const manager = new SocketManager();
        const stateHandler = jest.fn();

        manager.onStateChange(stateHandler);
        manager.connect('mock://currency-rates');

        jest.advanceTimersByTime(500);

        manager.disconnect();

        expect(stateHandler).toHaveBeenCalledWith('Disconnected');
    });
});