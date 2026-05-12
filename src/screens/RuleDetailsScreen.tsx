import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RulesStackParamList } from '../navigation/types';
import { useRulesContext } from '../context/RulesContext';
import { ConversionRule } from '../models/ConversionRule';

type Props = NativeStackScreenProps<RulesStackParamList, 'RuleDetails'>;

export default function RuleDetailsScreen({ route }: Props) {
    const { ruleId } = route.params;
    const { getRule } = useRulesContext();

    const [rule, setRule] = useState<ConversionRule | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadRule();
    }, [ruleId]);

    const loadRule = async () => {
        setLoading(true);
        const foundRule = await getRule(ruleId);
        setRule(foundRule);
        setLoading(false);
    };

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#2563EB" />
            </View>
        );
    }

    if (!rule) {
        return (
            <View style={styles.container}>
                <Text>Правило не знайдено</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{rule.title}</Text>
            <Text style={styles.text}>ID: {rule.id}</Text>
            <Text style={styles.text}>Мінімальна сума: {rule.minAmount}</Text>
            <Text style={styles.text}>Комісія: {rule.feePercent}%</Text>
            <Text style={styles.text}>Активне: {rule.isActive ? 'Так' : 'Ні'}</Text>
            <Text style={styles.text}>Sync status: {rule.syncStatus}</Text>
            <Text style={styles.text}>
                Створено: {rule.createdAt.toLocaleDateString()}
            </Text>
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
    text: {
        fontSize: 16,
        marginBottom: 10,
    },
});