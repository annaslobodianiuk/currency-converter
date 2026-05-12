import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    Pressable,
    StyleSheet,
} from 'react-native';
import { useBiometricContext } from '../context/BiometricContext';

type Props = {
    onLoginSuccess: () => void;
};

export default function LoginScreen({ onLoginSuccess }: Props) {
    const {
        authState,
        biometricType,
        isAvailable,
        isEnabled,
        message,
        mode,
        setMode,
        authenticate,
    } = useBiometricContext();

    const [password, setPassword] = useState('');
    const [passwordMessage, setPasswordMessage] = useState('');

    const handlePasswordLogin = () => {
        if (password === '1234') {
            setPasswordMessage('');
            onLoginSuccess();
        } else {
            setPasswordMessage('Невірний пароль. Підказка для лабораторної: 1234');
        }
    };

    const handleBiometricLogin = async () => {
        const result = await authenticate('Увійдіть у конвертер валют');

        if (result === 'SUCCESS') {
            onLoginSuccess();
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Вхід у застосунок</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Пароль</Text>

                <TextInput
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                    placeholder="Введіть пароль"
                    secureTextEntry
                />

                <Pressable style={styles.button} onPress={handlePasswordLogin}>
                    <Text style={styles.buttonText}>Увійти через пароль</Text>
                </Pressable>

                {passwordMessage ? (
                    <Text style={styles.errorText}>{passwordMessage}</Text>
                ) : null}
            </View>

            <View style={styles.card}>
                <Text style={styles.sectionTitle}>Біометрія</Text>

                <View style={styles.modeRow}>
                    <Pressable
                        style={[
                            styles.modeButton,
                            mode === 'REAL' && styles.activeModeButton,
                        ]}
                        onPress={() => setMode('REAL')}
                    >
                        <Text
                            style={[
                                styles.modeButtonText,
                                mode === 'REAL' && styles.activeModeButtonText,
                            ]}
                        >
                            Real
                        </Text>
                    </Pressable>

                    <Pressable
                        style={[
                            styles.modeButton,
                            mode === 'MOCK' && styles.activeModeButton,
                        ]}
                        onPress={() => setMode('MOCK')}
                    >
                        <Text
                            style={[
                                styles.modeButtonText,
                                mode === 'MOCK' && styles.activeModeButtonText,
                            ]}
                        >
                            Mock
                        </Text>
                    </Pressable>
                </View>

                <Text style={styles.infoText}>Режим: {mode}</Text>
                <Text style={styles.infoText}>Тип датчика: {biometricType}</Text>
                <Text style={styles.infoText}>
                    Доступність: {isAvailable ? 'Доступна' : 'Недоступна'}
                </Text>
                <Text style={styles.infoText}>
                    Увімкнено користувачем: {isEnabled ? 'Так' : 'Ні'}
                </Text>
                <Text style={styles.infoText}>Стан: {authState}</Text>

                <Pressable
                    style={[
                        styles.button,
                        (!isAvailable || !isEnabled) && styles.disabledButton,
                    ]}
                    onPress={handleBiometricLogin}
                    disabled={!isAvailable || !isEnabled}
                >
                    <Text style={styles.buttonText}>Увійти через біометрію</Text>
                </Pressable>

                {message ? <Text style={styles.message}>{message}</Text> : null}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#F4F7FB',
        justifyContent: 'center',
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        marginBottom: 20,
        textAlign: 'center',
        color: '#111827',
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 14,
        marginBottom: 16,
    },
    label: {
        fontSize: 15,
        color: '#4B5563',
        marginBottom: 8,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 10,
        color: '#111827',
    },
    input: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        backgroundColor: '#FFFFFF',
        fontSize: 16,
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 14,
        borderRadius: 10,
        marginTop: 14,
        alignItems: 'center',
    },
    disabledButton: {
        backgroundColor: '#9CA3AF',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    infoText: {
        fontSize: 15,
        color: '#374151',
        marginBottom: 6,
    },
    message: {
        marginTop: 12,
        color: '#2563EB',
        fontWeight: '600',
    },
    errorText: {
        marginTop: 12,
        color: '#DC2626',
        fontWeight: '600',
    },
    modeRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 12,
    },
    modeButton: {
        flex: 1,
        borderWidth: 1,
        borderColor: '#2563EB',
        borderRadius: 10,
        padding: 10,
        alignItems: 'center',
    },
    activeModeButton: {
        backgroundColor: '#2563EB',
    },
    modeButtonText: {
        color: '#2563EB',
        fontWeight: '700',
    },
    activeModeButtonText: {
        color: '#FFFFFF',
    },
});