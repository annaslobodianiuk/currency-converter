import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import MainTabNavigator from './navigation/MainTabNavigator';
import HistoryScreen from './screens/HistoryScreen';
import LoginScreen from './screens/LoginScreen';

import { HistoryProvider } from './context/HistoryContext';
import { ProfileProvider } from './context/ProfileContext';
import { RatesProvider } from './context/RatesContext';
import { RulesProvider } from './context/RulesContext';
import { SocketRatesProvider } from './context/SocketRatesContext';
import { BiometricProvider } from './context/BiometricContext';

export type RootStackParamList = {
    MainTabs: undefined;
    History: undefined;
};

const RootStack = createNativeStackNavigator<RootStackParamList>();

function AppContent() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    if (!isLoggedIn) {
        return <LoginScreen onLoginSuccess={() => setIsLoggedIn(true)} />;
    }

    return (
        <NavigationContainer>
            <RootStack.Navigator>
                <RootStack.Screen
                    name="MainTabs"
                    component={MainTabNavigator}
                    options={{ headerShown: false }}
                />

                <RootStack.Screen
                    name="History"
                    component={HistoryScreen}
                    options={{ title: 'Історія' }}
                />
            </RootStack.Navigator>
        </NavigationContainer>
    );
}

export default function App() {
    return (
        <BiometricProvider>
            <ProfileProvider>
                <RatesProvider>
                    <RulesProvider>
                        <HistoryProvider>
                            <SocketRatesProvider>
                                <AppContent />
                            </SocketRatesProvider>
                        </HistoryProvider>
                    </RulesProvider>
                </RatesProvider>
            </ProfileProvider>
        </BiometricProvider>
    );
}