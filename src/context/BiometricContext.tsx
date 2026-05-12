import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
    AuthResult,
    BiometricType,
    biometricManager,
    IBiometricManager,
} from '../services/BiometricManager';
import { MockBiometricManager } from '../services/MockBiometricManager';
import {
    getBiometricEnabled,
    setBiometricEnabled,
} from '../storage/biometricSettings';

export type BiometricAuthState =
    | 'Idle'
    | 'Authenticating'
    | 'Success'
    | 'Failed'
    | 'Unavailable';

export type BiometricMode = 'REAL' | 'MOCK';

type BiometricContextType = {
    authState: BiometricAuthState;
    biometricType: BiometricType;
    isAvailable: boolean;
    isEnabled: boolean;
    message: string;
    mode: BiometricMode;
    checkBiometricAvailability: () => Promise<void>;
    authenticate: (reason: string) => Promise<AuthResult>;
    toggleBiometric: (value: boolean) => Promise<void>;
    setMode: (mode: BiometricMode) => Promise<void>;
};

const BiometricContext = createContext<BiometricContextType | undefined>(
    undefined
);

type Props = {
    children: ReactNode;
    manager?: IBiometricManager;
};

export function BiometricProvider({
                                      children,
                                      manager = biometricManager,
                                  }: Props) {
    const [authState, setAuthState] = useState<BiometricAuthState>('Idle');
    const [biometricType, setBiometricType] = useState<BiometricType>('NONE');
    const [isAvailable, setIsAvailable] = useState(false);
    const [isEnabled, setIsEnabled] = useState(false);
    const [message, setMessage] = useState('');
    const [mode, setModeState] = useState<BiometricMode>('REAL');

    const [activeManager, setActiveManager] =
        useState<IBiometricManager>(manager);

    const checkBiometricAvailability = async () => {
        const availability = await activeManager.checkAvailability();

        setIsAvailable(availability.available);
        setBiometricType(availability.type);

        if (!availability.available) {
            setAuthState('Unavailable');
            setMessage('Біометрія недоступна на цьому пристрої');
        } else {
            setAuthState('Idle');
            setMessage('');
        }
    };

    const loadSettings = async () => {
        const enabled = await getBiometricEnabled();
        setIsEnabled(enabled);
    };

    const authenticate = async (reason: string): Promise<AuthResult> => {
        if (!isAvailable) {
            setAuthState('Unavailable');
            setMessage('Біометрія недоступна');
            return 'UNAVAILABLE';
        }

        if (!isEnabled) {
            setAuthState('Failed');
            setMessage('Біометрія вимкнена в налаштуваннях');
            return 'FAILED';
        }

        setAuthState('Authenticating');
        setMessage('Очікується біометрична автентифікація...');

        const result = await activeManager.authenticate(reason);

        if (result === 'SUCCESS') {
            setAuthState('Success');
            setMessage('Автентифікація успішна');
        } else if (result === 'CANCELLED') {
            setAuthState('Failed');
            setMessage('Користувач скасував автентифікацію');
        } else if (result === 'UNAVAILABLE') {
            setAuthState('Unavailable');
            setMessage('Біометрія недоступна');
        } else {
            setAuthState('Failed');
            setMessage('Не вдалося пройти автентифікацію');
        }

        return result;
    };

    const toggleBiometric = async (value: boolean) => {
        await setBiometricEnabled(value);
        setIsEnabled(value);

        if (value) {
            setMessage('Біометричний вхід увімкнено');
        } else {
            setMessage('Біометричний вхід вимкнено');
            setAuthState('Idle');
        }
    };

    const setMode = async (newMode: BiometricMode) => {
        setModeState(newMode);

        if (newMode === 'MOCK') {
            setActiveManager(
                new MockBiometricManager(
                    { available: true, type: 'FINGERPRINT' },
                    'SUCCESS'
                )
            );
            await setBiometricEnabled(true);
            setIsEnabled(true);
            setIsAvailable(true);
            setBiometricType('FINGERPRINT');
            setAuthState('Idle');
            setMessage('Увімкнено mock-режим біометрії');
        } else {
            setActiveManager(manager);
            setMessage('Увімкнено реальний режим біометрії');
        }
    };

    useEffect(() => {
        checkBiometricAvailability();
        loadSettings();
    }, [activeManager]);

    return (
        <BiometricContext.Provider
            value={{
                authState,
                biometricType,
                isAvailable,
                isEnabled,
                message,
                mode,
                checkBiometricAvailability,
                authenticate,
                toggleBiometric,
                setMode,
            }}
        >
            {children}
        </BiometricContext.Provider>
    );
}

export function useBiometricContext() {
    const context = useContext(BiometricContext);

    if (!context) {
        throw new Error('useBiometricContext must be used inside BiometricProvider');
    }

    return context;
}