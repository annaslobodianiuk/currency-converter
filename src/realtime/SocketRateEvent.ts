export type SocketRateEventType = 'RATE_UPDATED' | 'SERVER_NOTICE';

export type SocketRateEvent = {
    id: number;
    type: SocketRateEventType;
    currency: string;
    rate: number;
    message: string;
    changedAt: Date;
};