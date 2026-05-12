import { MockBiometricManager } from '../src/services/MockBiometricManager';

describe('MockBiometricManager', () => {
    test('checkAvailability повертає доступний fingerprint', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        const result = await manager.checkAvailability();

        expect(result.available).toBe(true);
        expect(result.type).toBe('FINGERPRINT');
    });

    test('checkAvailability повертає unavailable', async () => {
        const manager = new MockBiometricManager(
            { available: false, type: 'NONE' },
            'UNAVAILABLE'
        );

        const result = await manager.checkAvailability();

        expect(result.available).toBe(false);
        expect(result.type).toBe('NONE');
    });

    test('authenticate повертає SUCCESS', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'SUCCESS'
        );

        await expect(manager.authenticate('Тест')).resolves.toBe('SUCCESS');
    });

    test('authenticate повертає FAILED', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'FAILED'
        );

        await expect(manager.authenticate('Тест')).resolves.toBe('FAILED');
    });

    test('authenticate повертає CANCELLED', async () => {
        const manager = new MockBiometricManager(
            { available: true, type: 'FINGERPRINT' },
            'CANCELLED'
        );

        await expect(manager.authenticate('Тест')).resolves.toBe('CANCELLED');
    });
});