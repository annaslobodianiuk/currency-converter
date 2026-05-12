import React, { useMemo, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Pressable,
    TextInput,
    ScrollView,
} from 'react-native';
import { rules } from '../data/mockData';
import { useHistoryContext } from '../context/HistoryContext';
import { ConversionHistoryItem } from '../models/ConversionHistoryItem';
import { useRatesContext } from '../context/RatesContext';

type Props = {
    navigation: any;
};

export default function ConverterScreen({ navigation }: Props) {
    const [amount, setAmount] = useState('100');
    const [fromCode, setFromCode] = useState('USD');
    const [toCode, setToCode] = useState('UAH');
    const [convertedValue, setConvertedValue] = useState<number | null>(null);

    const { addHistoryItem, history } = useHistoryContext();
    const { rates } = useRatesContext();

    const activeRule = useMemo(() => {
        return rules.find((rule) => rule.isActive);
    }, []);

    const availableCurrencies = useMemo(() => {
        return ['UAH', ...rates.map((item) => item.cc)];
    }, [rates]);

    const findRate = (code: string) => rates.find((item) => item.cc === code);

    const handleConvert = async () => {
        const numericAmount = parseFloat(amount);

        if (isNaN(numericAmount) || numericAmount <= 0) {
            setConvertedValue(null);
            return;
        }

        let result = 0;

        if (fromCode === toCode) {
            result = numericAmount;
        } else {
            const fromRate = findRate(fromCode);
            const toRate = findRate(toCode);

            if (fromCode === 'UAH' && toRate) {
                result = numericAmount / toRate.rate;
            } else if (toCode === 'UAH' && fromRate) {
                result = numericAmount * fromRate.rate;
            } else if (fromRate && toRate) {
                const amountInUAH = numericAmount * fromRate.rate;
                result = amountInUAH / toRate.rate;
            } else {
                setConvertedValue(null);
                return;
            }
        }

        setConvertedValue(result);

        const newHistoryItem = new ConversionHistoryItem(
            history.length + 1,
            fromCode,
            toCode,
            numericAmount,
            Number(result.toFixed(2)),
            true,
            new Date()
        );

        await addHistoryItem(newHistoryItem);
    };

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Конвертер валют</Text>

            <View style={styles.card}>
                <Text style={styles.label}>Введіть суму</Text>
                <TextInput
                    style={styles.input}
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="numeric"
                    placeholder="Наприклад: 150"
                />

                <Text style={styles.label}>З якої валюти</Text>
                <View style={styles.currencyRow}>
                    {availableCurrencies.map((code) => (
                        <Pressable
                            key={`from-${code}`}
                            style={[
                                styles.currencyButton,
                                fromCode === code && styles.activeCurrencyButton,
                            ]}
                            onPress={() => setFromCode(code)}
                        >
                            <Text
                                style={[
                                    styles.currencyButtonText,
                                    fromCode === code && styles.activeCurrencyButtonText,
                                ]}
                            >
                                {code}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                <Text style={styles.label}>В яку валюту</Text>
                <View style={styles.currencyRow}>
                    {availableCurrencies.map((code) => (
                        <Pressable
                            key={`to-${code}`}
                            style={[
                                styles.currencyButton,
                                toCode === code && styles.activeCurrencyButton,
                            ]}
                            onPress={() => setToCode(code)}
                        >
                            <Text
                                style={[
                                    styles.currencyButtonText,
                                    toCode === code && styles.activeCurrencyButtonText,
                                ]}
                            >
                                {code}
                            </Text>
                        </Pressable>
                    ))}
                </View>

                <Pressable style={styles.button} onPress={handleConvert}>
                    <Text style={styles.buttonText}>Конвертувати</Text>
                </Pressable>

                <Text style={styles.resultLabel}>Результат</Text>
                <Text style={styles.resultValue}>
                    {convertedValue !== null
                        ? `${convertedValue.toFixed(2)} ${toCode}`
                        : 'Введіть коректну суму або дочекайтесь курсів'}
                </Text>

                <Text style={styles.ruleTitle}>Активне правило</Text>
                <Text style={styles.ruleText}>
                    {activeRule ? activeRule.title : 'Немає активного правила'}
                </Text>
                {activeRule && (
                    <>
                        <Text style={styles.ruleText}>
                            Мінімальна сума: {activeRule.minAmount}
                        </Text>
                        <Text style={styles.ruleText}>
                            Комісія: {activeRule.feePercent}%
                        </Text>
                    </>
                )}
            </View>

            <Pressable
                style={[styles.button, styles.secondaryButton]}
                onPress={() => navigation.navigate('History')}
            >
                <Text style={styles.buttonText}>Перейти до історії</Text>
            </Pressable>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        backgroundColor: '#F4F7FB',
        flexGrow: 1,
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
        marginBottom: 20,
    },
    label: {
        fontSize: 15,
        color: '#555',
        marginBottom: 8,
        marginTop: 10,
    },
    input: {
        borderWidth: 1,
        borderColor: '#D1D5DB',
        borderRadius: 10,
        paddingHorizontal: 12,
        paddingVertical: 10,
        fontSize: 16,
        backgroundColor: '#FAFAFA',
    },
    currencyRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 8,
        marginBottom: 8,
    },
    currencyButton: {
        paddingVertical: 10,
        paddingHorizontal: 14,
        backgroundColor: '#E5E7EB',
        borderRadius: 10,
    },
    activeCurrencyButton: {
        backgroundColor: '#2563EB',
    },
    currencyButtonText: {
        color: '#111827',
        fontWeight: '600',
    },
    activeCurrencyButtonText: {
        color: '#FFFFFF',
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 14,
        borderRadius: 10,
        marginTop: 16,
    },
    secondaryButton: {
        marginTop: 0,
    },
    buttonText: {
        color: '#FFFFFF',
        textAlign: 'center',
        fontWeight: '600',
        fontSize: 16,
    },
    resultLabel: {
        fontSize: 15,
        color: '#666',
        marginTop: 20,
    },
    resultValue: {
        fontSize: 22,
        fontWeight: '700',
        marginTop: 6,
        color: '#111827',
    },
    ruleTitle: {
        fontSize: 17,
        fontWeight: '700',
        marginTop: 20,
        marginBottom: 8,
    },
    ruleText: {
        fontSize: 15,
        marginBottom: 6,
        color: '#374151',
    },
});