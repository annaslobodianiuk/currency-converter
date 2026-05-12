import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { useHistoryContext } from '../context/HistoryContext';

export default function HistoryScreen() {
    const { history, removeHistoryItem } = useHistoryContext();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Історія конвертацій</Text>

            <FlatList
                data={history}
                keyExtractor={(item) => item.id.toString()}
                ListEmptyComponent={<Text>Історія поки що порожня</Text>}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Text style={styles.cardTitle}>
                            {item.fromCode} → {item.toCode}
                        </Text>
                        <Text>Сума: {item.amount}</Text>
                        <Text>Результат: {item.result}</Text>
                        <Text>Успішно: {item.isSuccessful ? 'Так' : 'Ні'}</Text>
                        <Text>Дата: {item.createdAt.toLocaleDateString()}</Text>

                        <Pressable
                            style={styles.deleteButton}
                            onPress={() => removeHistoryItem(item.id)}
                        >
                            <Text style={styles.deleteButtonText}>Видалити транзакцію</Text>
                        </Pressable>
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
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 8,
    },
    deleteButton: {
        marginTop: 12,
        backgroundColor: '#DC2626',
        paddingVertical: 10,
        borderRadius: 8,
        alignItems: 'center',
    },
    deleteButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
});