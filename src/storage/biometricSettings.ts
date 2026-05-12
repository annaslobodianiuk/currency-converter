import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'biometric_enabled';

export const setBiometricEnabled = async (value: boolean) => {
    await AsyncStorage.setItem(KEY, JSON.stringify(value));
};

export const getBiometricEnabled = async (): Promise<boolean> => {
    const value = await AsyncStorage.getItem(KEY);
    return value ? JSON.parse(value) : false;
};