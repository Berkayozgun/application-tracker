import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import {
    getOnboarded,
    loadApplications,
    loadUser,
    setOnboarded as persistOnboarded,
    saveUser as persistUser,
    saveApplications
} from '../storage';
import { ApplicationStatus, JobApplication } from '../types';

interface ApplicationContextType {
    applications: JobApplication[];
    addApplication: (application: Omit<JobApplication, 'id' | 'dateApplied'>) => Promise<void>;
    updateStatus: (id: string, status: ApplicationStatus) => Promise<void>;
    deleteApplication: (id: string) => Promise<void>;
    userName: string | null;
    updateUser: (name: string) => Promise<void>;
    isOnboarded: boolean;
    completeOnboarding: () => Promise<void>;
    loading: boolean;
    confettiTrigger: number;
    triggerConfetti: () => void;
}

const ApplicationContext = createContext<ApplicationContextType | undefined>(undefined);

export const ApplicationProvider = ({ children }: { children: ReactNode }) => {
    const [applications, setApplications] = useState<JobApplication[]>([]);
    const [userName, setUserName] = useState<string | null>(null);
    const [isOnboarded, setIsOnboarded] = useState(false);
    const [loading, setLoading] = useState(true);
    const [confettiTrigger, setConfettiTrigger] = useState(0);

    const triggerConfetti = () => {
        setConfettiTrigger(prev => prev + 1);
    };

    useEffect(() => {
        const initData = async () => {
            const [storedApps, storedUser, storedOnboarded] = await Promise.all([
                loadApplications(),
                loadUser(),
                getOnboarded()
            ]);
            setApplications(storedApps);
            setUserName(storedUser);
            setIsOnboarded(storedOnboarded);
            setLoading(false);
        };
        initData();
    }, []);

    const addApplication = async (newApp: Omit<JobApplication, 'id' | 'dateApplied'>) => {
        const application: JobApplication = {
            ...newApp,
            id: uuidv4(),
            dateApplied: new Date().toISOString(),
        };
        const updatedApps = [...applications, application];
        setApplications(updatedApps);
        await saveApplications(updatedApps);
    };

    const updateStatus = async (id: string, status: ApplicationStatus) => {
        const updatedApps = applications.map((app) =>
            app.id === id ? { ...app, status } : app
        );
        setApplications(updatedApps);
        await saveApplications(updatedApps);

        if (status === 'offer') {
            triggerConfetti();
        }
    };

    const deleteApplication = async (id: string) => {
        const updatedApps = applications.filter((app) => app.id !== id);
        setApplications(updatedApps);
        await saveApplications(updatedApps);
    };

    const updateUser = async (name: string) => {
        setUserName(name);
        await persistUser(name);
    };

    const completeOnboarding = async () => {
        setIsOnboarded(true);
        await persistOnboarded(true);
    };

    return (
        <ApplicationContext.Provider
            value={{
                applications,
                addApplication,
                updateStatus,
                deleteApplication,
                userName,
                updateUser,
                isOnboarded,
                completeOnboarding,
                loading,
                confettiTrigger,
                triggerConfetti,
            }}
        >
            {children}
        </ApplicationContext.Provider>
    );
};

export const useApplications = () => {
    const context = useContext(ApplicationContext);
    if (context === undefined) {
        throw new Error('useApplications must be used within an ApplicationProvider');
    }
    return context;
};
