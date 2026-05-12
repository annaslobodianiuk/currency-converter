import { getProfile, saveProfile } from '../src/storage/profileStorage';
import { UserProfile } from '../src/models/UserProfile';

describe('profileStorage', () => {
    test('зберігає і читає профіль', async () => {
        const profile = new UserProfile(
            1,
            'Anna',
            'Студент',
            'USD',
            true,
            new Date('2026-04-20')
        );

        await saveProfile(profile);
        const loaded = await getProfile();

        expect(loaded.name).toBe('Anna');
        expect(loaded.role).toBe('Студент');
        expect(loaded.favoriteCurrency).toBe('USD');
        expect(loaded.notificationsEnabled).toBe(true);
    });
});