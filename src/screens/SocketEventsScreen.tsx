import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSocketRatesContext } from '../context/SocketRatesContext';

export default function SocketEventsScreen() {
    const { events, connectionState } = useSocketRatesContext();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Журнал WebSocket-подій</Text>

            <Text style={styles.status}>Стан з’єднання: {connectionState}</Text>

            <FlatList
                data={events}
                keyExtractor={(item) => `${item.id}-${item.currency}-${item.changedAt.getTime()}`}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>
                        Подій ще немає. Зачекай кілька секунд.
                    </Text>
                }
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.eventType}>{item.type}</Text>
                        <Text>{item.message}</Text>
                        <Text style={styles.date}>
                            {item.changedAt.toLocaleTimeString()}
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
        marginBottom: 12,
    },
    status: {
        fontSize: 15,
        color: '#2563EB',
        fontWeight: '600',
        marginBottom: 16,
    },
    emptyText: {
        color: '#6B7280',
        fontSize: 15,
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    eventType: {
        fontSize: 16,
        fontWeight: '700',
        marginBottom: 6,
    },
    date: {
        marginTop: 8,
        fontSize: 13,
        color: '#6B7280',
    },
});