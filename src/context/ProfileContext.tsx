import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { UserProfile } from '../models/UserProfile';
import { getProfile, saveProfile } from '../storage/profileStorage';

type ProfileContextType = {
    profile: UserProfile | null;
    updateProfile: (profile: UserProfile) => Promise<void>;
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export function ProfileProvider({ children }: { children: ReactNode }) {
    const [profile, setProfile] = useState<UserProfile | null>(null);

    useEffect(() => {
        loadProfile();
    }, []);

    const loadProfile = async () => {
        const storedProfile = await getProfile();
        setProfile(storedProfile);
    };

    const updateProfile = async (updatedProfile: UserProfile) => {
        await saveProfile(updatedProfile);
        setProfile(updatedProfile);
    };

    return (
        <ProfileContext.Provider value={{ profile, updateProfile }}>
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfileContext() {
    const context = useContext(ProfileContext);

    if (!context) {
        throw new Error('useProfileContext must be used inside ProfileProvider');
    }

    return context;
}