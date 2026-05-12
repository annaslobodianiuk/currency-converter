import AsyncStorage from '@react-native-async-storage/async-storage';
import { STORAGE_KEYS } from './storageKeys';
import { UserProfile } from '../models/UserProfile';

const defaultProfile = new UserProfile(
    1,
    'Anna',
    'Студент',
    'USD',
    true,
    new Date()
);

export async function saveProfile(profile: UserProfile): Promise<void> {
    await AsyncStorage.setItem(
        STORAGE_KEYS.PROFILE,
        JSON.stringify({
            ...profile,
            updatedAt: profile.updatedAt.toISOString(),
        })
    );
}

export async function getProfile(): Promise<UserProfile> {
    const raw = await AsyncStorage.getItem(STORAGE_KEYS.PROFILE);

    if (!raw) {
        await saveProfile(defaultProfile);
        return defaultProfile;
    }

    const parsed = JSON.parse(raw);

    return new UserProfile(
        parsed.id,
        parsed.name,
        parsed.role,
        parsed.favoriteCurrency,
        parsed.notificationsEnabled,
        new Date(parsed.updatedAt)
    );
}

export async function deleteProfile(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.PROFILE);
}