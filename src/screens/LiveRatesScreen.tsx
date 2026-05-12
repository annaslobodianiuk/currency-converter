import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    Pressable,
} from 'react-native';
import { useSocketRatesContext } from '../context/SocketRatesContext';

export default function LiveRatesScreen() {
    const {
        connectionState,
        liveRates,
        sendPing,
        simulateConnectionLost,
    } = useSocketRatesContext();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Live курси валют</Text>

            <View style={styles.statusBox}>
                <Text style={styles.statusLabel}>Стан WebSocket:</Text>
                <Text style={styles.statusValue}>{connectionState}</Text>
            </View>

            <View style={styles.buttonsRow}>
                <Pressable style={styles.button} onPress={sendPing}>
                    <Text style={styles.buttonText}>Надіслати ping</Text>
                </Pressable>

                <Pressable style={[styles.button, styles.warningButton]} onPress={simulateConnectionLost}>
                    <Text style={styles.buttonText}>Імітувати розрив</Text>
                </Pressable>
            </View>

            <FlatList
                data={liveRates}
                keyExtractor={(item) => item.currency}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        Очікуємо live-оновлення курсів...
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.currency}>{item.currency}</Text>
                        <Text style={styles.rate}>{item.rate} грн</Text>
                        <Text style={styles.date}>
                            Оновлено: {item.changedAt.toLocaleTimeString()}
                        </Text>
                    </View>
                )}
            />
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
        fontWeight: '700',
        marginBottom: 16,
    },
    statusBox: {
        backgroundColor: '#FFFFFF',
        padding: 14,
        borderRadius: 12,
        marginBottom: 12,
    },
    statusLabel: {
        fontSize: 14,
        color: '#6B7280',
    },
    statusValue: {
        marginTop: 4,
        fontSize: 18,
        fontWeight: '700',
        color: '#2563EB',
    },
    buttonsRow: {
        gap: 10,
        marginBottom: 16,
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 12,
        borderRadius: 10,
        alignItems: 'center',
    },
    warningButton: {
        backgroundColor: '#F97316',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    emptyText: {
        color: '#6B7280',
        fontSize: 15,
        marginTop: 10,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    currency: {
        fontSize: 20,
        fontWeight: '700',
    },
    rate: {
        fontSize: 17,
        marginTop: 6,
    },
    date: {
        fontSize: 14,
        color: '#6B7280',
        marginTop: 6,
    },
});