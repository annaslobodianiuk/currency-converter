import { FakeCurrencySocket } from './FakeCurrencySocket';
import { SocketConnectionState } from './SocketConnectionState';
import { SocketRateEvent } from '../realtime/SocketRateEvent';

type ParsedMessageHandler = (event: SocketRateEvent) => void;
type StateChangeHandler = (state: SocketConnectionState) => void;

export class SocketManager {
    private socket: FakeCurrencySocket | null = null;
    private messageHandler: ParsedMessageHandler | null = null;
    private stateHandler: StateChangeHandler | null = null;
    private retryCount = 0;
    private maxRetries = 1;
    private reconnectTimeout: ReturnType<typeof setTimeout> | null = null;

    connect(url: string) {
        this.socket?.disconnect();

        this.setState('Connecting');

        this.socket = new FakeCurrencySocket();

        this.socket.onMessage((message) => {
            try {
                const parsed = JSON.parse(message);

                const event: SocketRateEvent = {
                    id: parsed.id,
                    type: parsed.type,
                    currency: parsed.currency,
                    rate: parsed.rate,
                    message: parsed.message,
                    changedAt: new Date(parsed.changedAt),
                };

                this.messageHandler?.(event);
            } catch {
                console.log('Invalid socket message:', message);
            }
        });

        this.socket.onStateChange((state) => {
            if (state === 'open') {
                this.retryCount = 0;
                this.setState('Connected');
            }

            if (state === 'close') {
                this.setState('Disconnected');
            }

            if (state === 'error') {
                this.handleReconnect(url);
            }
        });

        this.socket.connect();
    }

    disconnect() {
        if (this.reconnectTimeout) {
            clearTimeout(this.reconnectTimeout);
            this.reconnectTimeout = null;
        }

        this.socket?.disconnect();
        this.socket = null;
        this.setState('Disconnected');
    }

    send(message: string) {
        this.socket?.send(message);
    }

    onMessage(handler: ParsedMessageHandler) {
        this.messageHandler = handler;
    }

    onStateChange(handler: StateChangeHandler) {
        this.stateHandler = handler;
    }

    simulateConnectionLost() {
        this.socket?.simulateConnectionLost();
    }

    private handleReconnect(url: string) {
        if (this.retryCount >= this.maxRetries) {
            this.setState('Disconnected');
            return;
        }

        this.retryCount += 1;
        this.setState('Reconnecting');

        this.reconnectTimeout = setTimeout(() => {
            this.connect(url);
        }, 1500);
    }

    private setState(state: SocketConnectionState) {
        this.stateHandler?.(state);
    }
}