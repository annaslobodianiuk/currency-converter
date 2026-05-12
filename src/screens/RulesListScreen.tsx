import React from 'react';
import {
    View,
    Text,
    FlatList,
    Pressable,
    StyleSheet,
    ActivityIndicator,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RulesStackParamList } from '../navigation/types';
import { useRulesContext } from '../context/RulesContext';

type Props = NativeStackScreenProps<RulesStackParamList, 'RulesList'>;

export default function RulesListScreen({ navigation }: Props) {
    const {
        rules,
        loading,
        refreshing,
        error,
        successMessage,
        refreshRules,
        removeRule,
    } = useRulesContext();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Правила конвертації</Text>

            <Pressable
                style={[styles.refreshButton, refreshing && styles.disabledButton]}
                onPress={refreshRules}
                disabled={refreshing}
            >
                <Text style={styles.refreshButtonText}>
                    {refreshing ? 'Оновлення...' : 'Оновити правила'}
                </Text>
            </Pressable>

            {loading ? <ActivityIndicator size="large" color="#2563EB" /> : null}
            {error ? <Text style={styles.error}>{error}</Text> : null}
            {successMessage ? <Text style={styles.success}>{successMessage}</Text> : null}

            <FlatList
                data={rules}
                keyExtractor={(item) => item.id.toString()}
                renderItem={({ item }) => (
                    <View style={styles.card}>
                        <Pressable
                            onPress={() =>
                                navigation.navigate('RuleDetails', { ruleId: item.id })
                            }
                        >
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            <Text>Мінімальна сума: {item.minAmount}</Text>
                            <Text>Комісія: {item.feePercent}%</Text>
                            <Text>Активне: {item.isActive ? 'Так' : 'Ні'}</Text>
                            <Text>Sync: {item.syncStatus}</Text>
                        </Pressable>

                        <Pressable
                            style={styles.deleteButton}
                            onPress={() => removeRule(item.id)}
                        >
                            <Text style={styles.deleteButtonText}>Видалити правило</Text>
                        </Pressable>
                    </View>
                )}
                ListEmptyComponent={<Text>Список правил порожній</Text>}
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
    refreshButton: {
        backgroundColor: '#2563EB',
        padding: 12,
        borderRadius: 10,
        marginBottom: 16,
        alignItems: 'center',
    },
    disabledButton: {
        opacity: 0.7,
    },
    refreshButtonText: {
        color: '#FFFFFF',
        fontWeight: '600',
    },
    error: {
        color: '#DC2626',
        marginBottom: 12,
        fontSize: 15,
    },
    success: {
        color: '#15803D',
        marginBottom: 12,
        fontSize: 15,
        fontWeight: '600',
    },
    card: {
        backgroundColor: '#FFFFFF',
        padding: 16,
        borderRadius: 12,
        marginBottom: 12,
    },
    cardTitle: {
        fontSize: 17,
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