import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ConverterScreen from '../screens/ConverterScreen';
import RulesStackNavigator from './RulesStackNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import LiveRatesScreen from '../screens/LiveRatesScreen';
import SocketEventsScreen from '../screens/SocketEventsScreen';
import SecurityScreen from '../screens/SecurityScreen';

import { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

export default function MainTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: '#2563EB',
                tabBarInactiveTintColor: '#6B7280',
                tabBarIcon: () => null,
                tabBarIconStyle: {
                    display: 'none',
                },
                tabBarStyle: {
                    height: 54,
                },
                tabBarItemStyle: {
                    justifyContent: 'center',
                    alignItems: 'center',
                },
                tabBarLabelStyle: {
                    fontSize: 10,
                    fontWeight: '600',
                    margin: 0,
                    padding: 0,
                },
            }}
        >
            <Tab.Screen
                name="Converter"
                component={ConverterScreen}
                options={{ title: 'Конвертер' }}
            />

            <Tab.Screen
                name="Rules"
                component={RulesStackNavigator}
                options={{ title: 'Правила' }}
            />

            <Tab.Screen
                name="LiveRates"
                component={LiveRatesScreen}
                options={{ title: 'Live' }}
            />

            <Tab.Screen
                name="SocketEvents"
                component={SocketEventsScreen}
                options={{ title: 'Події' }}
            />

            <Tab.Screen
                name="Security"
                component={SecurityScreen}
                options={{ title: 'Безпека' }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{ title: 'Профіль' }}
            />
        </Tab.Navigator>
    );
}