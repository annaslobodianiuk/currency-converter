import * as LocalAuthentication from 'expo-local-authentication';

export type BiometricType = 'FINGERPRINT' | 'FACE_ID' | 'UNKNOWN' | 'NONE';

export type AuthResult =
    | 'SUCCESS'
    | 'FAILED'
    | 'CANCELLED'
    | 'UNAVAILABLE';

export type BiometricAvailability = {
    available: boolean;
    type: BiometricType;
};

export interface IBiometricManager {
    checkAvailability(): Promise<BiometricAvailability>;
    authenticate(reason: string): Promise<AuthResult>;
}

export class ExpoBiometricManager implements IBiometricManager {
    async checkAvailability(): Promise<BiometricAvailability> {
        const hasHardware = await LocalAuthentication.hasHardwareAsync();
        const isEnrolled = await LocalAuthentication.isEnrolledAsync();

        if (!hasHardware || !isEnrolled) {
            return { available: false, type: 'NONE' };
        }

        const types = await LocalAuthentication.supportedAuthenticationTypesAsync();

        if (types.includes(LocalAuthentication.AuthenticationType.FINGERPRINT)) {
            return { available: true, type: 'FINGERPRINT' };
        }

        if (types.includes(LocalAuthentication.AuthenticationType.FACIAL_RECOGNITION)) {
            return { available: true, type: 'FACE_ID' };
        }

        return { available: true, type: 'UNKNOWN' };
    }

    async authenticate(reason: string): Promise<AuthResult> {
        try {
            const result = await LocalAuthentication.authenticateAsync({
                promptMessage: reason,
                fallbackLabel: 'Use Passcode',
                cancelLabel: 'Cancel',
            });

            if (result.success) {
                return 'SUCCESS';
            }

            if (result.error === 'user_cancel') {
                return 'CANCELLED';
            }

            return 'FAILED';
        } catch {
            return 'UNAVAILABLE';
        }
    }
}

export const biometricManager = new ExpoBiometricManager();