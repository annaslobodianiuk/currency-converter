import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import SecurityScreen from '../src/screens/SecurityScreen';
import { BiometricProvider } from '../src/context/BiometricContext';
import { MockBiometricManager } from '../src/services/MockBiometricManager';

describe('SecurityScreen biometric', () => {
    test('показує дані біометрії', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        const { getByText } = render(
            <BiometricProvider manager={manager}>
                <SecurityScreen />
            </BiometricProvider>
        );

        await waitFor(() => {
            expect(getByText('Безпека')).toBeTruthy();
            expect(getByText('Тип датчика: FINGERPRINT')).toBeTruthy();
            expect(getByText('Доступність: Доступна')).toBeTruthy();
        });
    });

    test('тумблер зберігає увімкнення біометрії', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        const { getByText, getByRole } = render(
            <BiometricProvider manager={manager}>
                <SecurityScreen />
            </BiometricProvider>
        );

        const switchElement = getByRole('switch');

        fireEvent(switchElement, 'valueChange', true);

        await waitFor(() => {
            expect(getByText('Біометричний вхід увімкнено')).toBeTruthy();
        });
    });

    test('кнопка перевірки датчика оновлює стан', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        const { getByText } = render(
            <BiometricProvider manager={manager}>
                <SecurityScreen />
            </BiometricProvider>
        );

        fireEvent.press(getByText('Перевірити датчик'));

        await waitFor(() => {
            expect(getByText('Поточний стан: Idle')).toBeTruthy();
        });
    });

    test('недоступний датчик показує повідомлення', async () => {
        const manager = new MockBiometricManager(
            { available: false, type: 'NONE' },
            'UNAVAILABLE'
        );

        const { getByText } = render(
            <BiometricProvider manager={manager}>
                <SecurityScreen />
            </BiometricProvider>
        );

        await waitFor(() => {
            expect(getByText('Доступність: Недоступна')).toBeTruthy();
            expect(getByText('Біометрія недоступна на цьому пристрої')).toBeTruthy();
        });
    });
});