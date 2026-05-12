import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import RulesListScreen from '../screens/RulesListScreen';
import RuleDetailsScreen from '../screens/RuleDetailsScreen';
import { RulesStackParamList } from './types';

const Stack = createNativeStackNavigator<RulesStackParamList>();

export default function RulesStackNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen
                name="RulesList"
                component={RulesListScreen}
                options={{ title: 'Список правил' }}
            />
            <Stack.Screen
                name="RuleDetails"
                component={RuleDetailsScreen}
                options={{ title: 'Деталі правила' }}
            />
        </Stack.Navigator>
    );
}