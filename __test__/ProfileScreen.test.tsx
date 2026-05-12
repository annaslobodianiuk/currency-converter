import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import ProfileScreen from '../src/screens/ProfileScreen';
import { ProfileProvider } from '../src/context/ProfileContext';

describe('ProfileScreen', () => {
    test('показує профіль і дозволяє його зберегти', async () => {
        const { getByText, getAllByDisplayValue, getByDisplayValue } = render(
            <ProfileProvider>
                <ProfileScreen />
            </ProfileProvider>
        );

        await waitFor(() => {
            expect(getByText('Профіль користувача')).toBeTruthy();
        });

        const nameInput = getByDisplayValue('Anna');
        fireEvent.changeText(nameInput, 'Anna Updated');

        fireEvent.press(getByText('Зберегти профіль'));

        await waitFor(() => {
            expect(getByText('Профіль збережено')).toBeTruthy();
        });

        expect(getByDisplayValue('Anna Updated')).toBeTruthy();
    });
});