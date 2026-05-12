import { SocketRateEvent } from '../realtime/SocketRateEvent';

type MessageHandler = (message: string) => void;
type StateHandler = (state: 'open' | 'close' | 'error') => void;

let globalEventId = 1;

export class FakeCurrencySocket {
    private messageHandler: MessageHandler | null = null;
    private stateHandler: StateHandler | null = null;
    private intervalId: ReturnType<typeof setInterval> | null = null;

    connect() {
        setTimeout(() => {
            this.stateHandler?.('open');
            this.startSendingMessages();
        }, 500);
    }

    disconnect() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }

        this.stateHandler?.('close');
    }

    send(message: string) {
        console.log('Fake socket sent message:', message);
    }

    onMessage(handler: MessageHandler) {
        this.messageHandler = handler;
    }

    onStateChange(handler: StateHandler) {
        this.stateHandler = handler;
    }

    simulateConnectionLost() {
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }

        this.stateHandler?.('error');
    }

    private startSendingMessages() {
        const currencies = ['USD', 'EUR', 'PLN', 'GBP', 'CZK'];

        if (this.intervalId) {
            clearInterval(this.intervalId);
        }

        this.intervalId = setInterval(() => {
            const currency = currencies[Math.floor(Math.random() * currencies.length)];
            const rate = Number((35 + Math.random() * 20).toFixed(2));

            const event: SocketRateEvent = {
                id: globalEventId++,
                type: 'RATE_UPDATED',
                currency,
                rate,
                message: `Курс ${currency} оновлено до ${rate} грн`,
                changedAt: new Date(),
            };

            this.messageHandler?.(
                JSON.stringify({
                    ...event,
                    changedAt: event.changedAt.toISOString(),
                })
            );
        }, 3000);
    }
}