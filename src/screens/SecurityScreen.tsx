import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    Switch,
    Pressable,
} from 'react-native';
import { useBiometricContext } from '../context/BiometricContext';

export default function SecurityScreen() {
    const {
        authState,
        biometricType,
        isAvailable,
        isEnabled,
        message,
        toggleBiometric,
        checkBiometricAvailability,
    } = useBiometricContext();

    const handleToggle = async (value: boolean) => {
        await toggleBiometric(value);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Безпека</Text>

            <View style={styles.card}>
                <Text style={styles.cardTitle}>Біометрична автентифікація</Text>

                <Text style={styles.text}>
                    Тип датчика: {biometricType}
                </Text>

                <Text style={styles.text}>
                    Доступність: {isAvailable ? 'Доступна' : 'Недоступна'}
                </Text>

                <Text style={styles.text}>
                    Поточний стан: {authState}
                </Text>

                <View style={styles.switchRow}>
                    <Text style={styles.switchLabel}>Увімкнути біометрію</Text>

                    <Switch
                        value={isEnabled}
                        onValueChange={handleToggle}
                        disabled={!isAvailable}
                    />
                </View>

                <Pressable
                    style={styles.button}
                    onPress={checkBiometricAvailability}
                >
                    <Text style={styles.buttonText}>Перевірити датчик</Text>
                </Pressable>

                {message ? <Text style={styles.message}>{message}</Text> : null}
            </View>

            <View style={styles.infoBox}>
                <Text style={styles.infoTitle}>Пояснення</Text>
                <Text style={styles.infoText}>
                    Якщо біометрія недоступна в емуляторі, застосунок коректно показує
                    стан Unavailable. Для тестів буде використано mock-клас.
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: '#F4F7FB',
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        marginBottom: 16,
        color: '#111827',
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 14,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '700',
        marginBottom: 12,
    },
    text: {
        fontSize: 15,
        color: '#374151',
        marginBottom: 8,
    },
    switchRow: {
        marginTop: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    switchLabel: {
        fontSize: 16,
        fontWeight: '600',
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 13,
        borderRadius: 10,
        marginTop: 18,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    message: {
        marginTop: 12,
        color: '#2563EB',
        fontWeight: '600',
    },
    infoBox: {
        marginTop: 16,
        backgroundColor: '#E0ECFF',
        padding: 14,
        borderRadius: 12,
    },
    infoTitle: {
        fontWeight: '700',
        marginBottom: 6,
    },
    infoText: {
        color: '#374151',
        lineHeight: 20,
    },
});