import {
    getBiometricEnabled,
    setBiometricEnabled,
} from '../src/storage/biometricSettings';

describe('biometricSettings', () => {
    test('за замовчуванням біометрія вимкнена', async () => {
        const enabled = await getBiometricEnabled();

        expect(enabled).toBe(false);
    });

    test('зберігає true', async () => {
        await setBiometricEnabled(true);

        const enabled = await getBiometricEnabled();

        expect(enabled).toBe(true);
    });

    test('зберігає false', async () => {
        await setBiometricEnabled(true);
        await setBiometricEnabled(false);

        const enabled = await getBiometricEnabled();

        expect(enabled).toBe(false);
    });
});