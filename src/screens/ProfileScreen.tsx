import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    Switch,
    Pressable,
    ScrollView,
} from 'react-native';
import { useProfileContext } from '../context/ProfileContext';
import { UserProfile } from '../models/UserProfile';

export default function ProfileScreen() {
    const { profile, updateProfile } = useProfileContext();

    const [name, setName] = useState('');
    const [role, setRole] = useState('');
    const [favoriteCurrency, setFavoriteCurrency] = useState('');
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);
    const [savedMessage, setSavedMessage] = useState('');

    useEffect(() => {
        if (profile) {
            setName(profile.name);
            setRole(profile.role);
            setFavoriteCurrency(profile.favoriteCurrency);
            setNotificationsEnabled(profile.notificationsEnabled);
        }
    }, [profile]);

    const handleSave = async () => {
        if (!profile) return;

        const updatedProfile = new UserProfile(
            profile.id,
            name,
            role,
            favoriteCurrency,
            notificationsEnabled,
            new Date()
        );

        await updateProfile(updatedProfile);
        setSavedMessage('Профіль збережено');
    };

    if (!profile) {
        return (
            <View style={styles.container}>
                <Text>Завантаження профілю...</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Text style={styles.title}>Профіль користувача</Text>

            <Text style={styles.label}>Ім’я</Text>
            <TextInput style={styles.input} value={name} onChangeText={setName} />

            <Text style={styles.label}>Роль</Text>
            <TextInput style={styles.input} value={role} onChangeText={setRole} />

            <Text style={styles.label}>Улюблена валюта</Text>
            <TextInput
                style={styles.input}
                value={favoriteCurrency}
                onChangeText={setFavoriteCurrency}
            />

            <View style={styles.switchRow}>
                <Text style={styles.label}>Сповіщення</Text>
                <Switch
                    value={notificationsEnabled}
                    onValueChange={setNotificationsEnabled}
                />
            </View>

            <Pressable style={styles.button} onPress={handleSave}>
                <Text style={styles.buttonText}>Зберегти профіль</Text>
            </Pressable>

            {savedMessage ? <Text style={styles.success}>{savedMessage}</Text> : null}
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
        backgroundColor: '#FFFFFF',
    },
    switchRow: {
        marginTop: 14,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#2563EB',
        padding: 14,
        borderRadius: 10,
        marginTop: 24,
    },
    buttonText: {
        color: '#FFFFFF',
        textAlign: 'center',
        fontWeight: '600',
        fontSize: 16,
    },
    success: {
        marginTop: 14,
        color: '#15803D',
        fontSize: 15,
        fontWeight: '600',
    },
});