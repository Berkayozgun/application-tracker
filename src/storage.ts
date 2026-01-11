import AsyncStorage from '@react-native-async-storage/async-storage';
import { JobApplication } from './types';

const STORAGE_KEY = '@job_applications';
const USER_KEY = '@user_profile';
const ONBOARDING_KEY = '@onboarding_complete';

export const saveApplications = async (applications: JobApplication[]): Promise<void> => {
    try {
        const jsonValue = JSON.stringify(applications);
        await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
    } catch (e) {
        console.error('Error saving applications:', e);
    }
};

export const loadApplications = async (): Promise<JobApplication[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Error loading applications:', e);
        return [];
    }
};

export const saveUser = async (name: string): Promise<void> => {
    try {
        await AsyncStorage.setItem(USER_KEY, name);
    } catch (e) {
        console.error('Error saving user:', e);
    }
};

export const loadUser = async (): Promise<string | null> => {
    try {
        return await AsyncStorage.getItem(USER_KEY);
    } catch (e) {
        console.error('Error loading user:', e);
        return null;
    }
};

export const setOnboarded = async (status: boolean): Promise<void> => {
    try {
        await AsyncStorage.setItem(ONBOARDING_KEY, JSON.stringify(status));
    } catch (e) {
        console.error('Error saving onboarding status:', e);
    }
};

export const getOnboarded = async (): Promise<boolean> => {
    try {
        const value = await AsyncStorage.getItem(ONBOARDING_KEY);
        return value != null ? JSON.parse(value) : false;
    } catch (e) {
        console.error('Error loading onboarding status:', e);
        return false;
    }
};
