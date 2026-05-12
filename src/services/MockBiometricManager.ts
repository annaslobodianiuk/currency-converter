import {
    AuthResult,
    BiometricAvailability,
    IBiometricManager,
} from './BiometricManager';

export class MockBiometricManager implements IBiometricManager {
    private availability: BiometricAvailability;
    private authResult: AuthResult;

    constructor(
        availability: BiometricAvailability = {
            available: true,
            type: 'FINGERPRINT',
        },
        authResult: AuthResult = 'SUCCESS'
    ) {
        this.availability = availability;
        this.authResult = authResult;
    }

    async checkAvailability(): Promise<BiometricAvailability> {
        return this.availability;
    }

    async authenticate(reason: string): Promise<AuthResult> {
        return this.authResult;
    }

    setAvailability(availability: BiometricAvailability) {
        this.availability = availability;
    }

    setAuthResult(result: AuthResult) {
        this.authResult = result;
    }
}