import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import LoginScreen from '../src/screens/LoginScreen';
import { BiometricProvider } from '../src/context/BiometricContext';
import { MockBiometricManager } from '../src/services/MockBiometricManager';

describe('LoginScreen biometric', () => {
    test('показує mock режим після натискання Mock', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        const { getByText } = render(
            <BiometricProvider manager={manager}>
                <LoginScreen onLoginSuccess={jest.fn()} />
            </BiometricProvider>
        );

        fireEvent.press(getByText('Mock'));

        await waitFor(() => {
            expect(getByText('Режим: MOCK')).toBeTruthy();
            expect(getByText('Тип датчика: FINGERPRINT')).toBeTruthy();
            expect(getByText('Доступність: Доступна')).toBeTruthy();
            expect(getByText('Увімкнено користувачем: Так')).toBeTruthy();
        });
    });

    test('успішний mock-вхід викликає onLoginSuccess', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        const onLoginSuccess = jest.fn();

        const { getByText } = render(
            <BiometricProvider manager={manager}>
                <LoginScreen onLoginSuccess={onLoginSuccess} />
            </BiometricProvider>
        );

        fireEvent.press(getByText('Mock'));

        await waitFor(() => {
            expect(getByText('Доступність: Доступна')).toBeTruthy();
            expect(getByText('Увімкнено користувачем: Так')).toBeTruthy();
        });

        fireEvent.press(getByText('Увійти через біометрію'));

        await waitFor(() => {
            expect(onLoginSuccess).toHaveBeenCalled();
        });
    });

    test('пароль 1234 викликає onLoginSuccess', () => {
        const onLoginSuccess = jest.fn();

        const { getByPlaceholderText, getByText } = render(
            <BiometricProvider
                manager={
                    new MockBiometricManager(
                        { available: true, type: 'FINGERPRINT' },
                        'SUCCESS'
                    )
                }
            >
                <LoginScreen onLoginSuccess={onLoginSuccess} />
            </BiometricProvider>
        );

        fireEvent.changeText(getByPlaceholderText('Введіть пароль'), '1234');
        fireEvent.press(getByText('Увійти через пароль'));

        expect(onLoginSuccess).toHaveBeenCalled();
    });

    test('неправильний пароль показує помилку', () => {
        const onLoginSuccess = jest.fn();

        const { getByPlaceholderText, getByText } = render(
            <BiometricProvider
                manager={
                    new MockBiometricManager(
                        { available: true, type: 'FINGERPRINT' },
                        'SUCCESS'
                    )
                }
            >
                <LoginScreen onLoginSuccess={onLoginSuccess} />
            </BiometricProvider>
        );

        fireEvent.changeText(getByPlaceholderText('Введіть пароль'), '0000');
        fireEvent.press(getByText('Увійти через пароль'));

        expect(
            getByText('Невірний пароль. Підказка для лабораторної: 1234')
        ).toBeTruthy();

        expect(onLoginSuccess).not.toHaveBeenCalled();
    });

    test('при недоступній біометрії показує Unavailable', async () => {
        const manager = new MockBiometricManager(
            { available: false, type: 'NONE' },
            'UNAVAILABLE'
        );

        const { getByText } = render(
            <BiometricProvider manager={manager}>
                <LoginScreen onLoginSuccess={jest.fn()} />
            </BiometricProvider>
        );

        await waitFor(() => {
            expect(getByText('Стан: Unavailable')).toBeTruthy();
            expect(getByText('Доступність: Недоступна')).toBeTruthy();
        });
    });
});