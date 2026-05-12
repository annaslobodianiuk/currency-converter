import React, { createContext, ReactNode, useContext, useEffect, useMemo, useState } from 'react';
import { SocketManager } from '../socket/SocketManager';
import { SocketConnectionState } from '../socket/SocketConnectionState';
import { SocketRateEvent } from '../realtime/SocketRateEvent';

type LiveRate = {
    currency: string;
    rate: number;
    changedAt: Date;
};

type SocketRatesContextType = {
    connectionState: SocketConnectionState;
    liveRates: LiveRate[];
    events: SocketRateEvent[];
    connect: () => void;
    disconnect: () => void;
    sendPing: () => void;
    simulateConnectionLost: () => void;
};

const SocketRatesContext = createContext<SocketRatesContextType | undefined>(undefined);

export function SocketRatesProvider({ children }: { children: ReactNode }) {
    const socketManager = useMemo(() => new SocketManager(), []);

    const [connectionState, setConnectionState] =
        useState<SocketConnectionState>('Disconnected');

    const [liveRates, setLiveRates] = useState<LiveRate[]>([]);
    const [events, setEvents] = useState<SocketRateEvent[]>([]);

    const connect = () => {
        socketManager.connect('mock://currency-rates');
    };

    const disconnect = () => {
        socketManager.disconnect();
    };

    const sendPing = () => {
        socketManager.send(
            JSON.stringify({
                type: 'PING',
                sentAt: new Date().toISOString(),
            })
        );
    };

    const simulateConnectionLost = () => {
        socketManager.simulateConnectionLost();
    };

    useEffect(() => {
        socketManager.onStateChange((state) => {
            setConnectionState(state);
        });

        socketManager.onMessage((event) => {
            setEvents((prev) => [event, ...prev]);

            if (event.type === 'RATE_UPDATED') {
                setLiveRates((prev) => {
                    const exists = prev.some((item) => item.currency === event.currency);

                    if (!exists) {
                        return [
                            {
                                currency: event.currency,
                                rate: event.rate,
                                changedAt: event.changedAt,
                            },
                            ...prev,
                        ];
                    }

                    return prev.map((item) =>
                        item.currency === event.currency
                            ? {
                                currency: event.currency,
                                rate: event.rate,
                                changedAt: event.changedAt,
                            }
                            : item
                    );
                });
            }
        });

        connect();

        return () => {
            disconnect();
        };
    }, [socketManager]);

    return (
        <SocketRatesContext.Provider
            value={{
                connectionState,
                liveRates,
                events,
                connect,
                disconnect,
                sendPing,
                simulateConnectionLost,
            }}
        >
            {children}
        </SocketRatesContext.Provider>
    );
}

export function useSocketRatesContext() {
    const context = useContext(SocketRatesContext);

    if (!context) {
        throw new Error('useSocketRatesContext must be used inside SocketRatesProvider');
    }

    return context;
}