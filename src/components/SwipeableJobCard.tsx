import { Feather } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import React, { useRef } from 'react';
import { Animated, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { useApplications } from '../context/ApplicationContext';
import { Theme } from '../theme';
import { JobApplication } from '../types';
import { JobCard } from './JobCard';

interface SwipeableJobCardProps {
    application: JobApplication;
    onPress: () => void;
}

export const SwipeableJobCard = ({ application, onPress }: SwipeableJobCardProps) => {
    const { deleteApplication, updateStatus } = useApplications();
    const swipeableRef = useRef<Swipeable>(null);

    const renderLeftActions = (
        progress: Animated.AnimatedInterpolation<number>,
        dragX: Animated.AnimatedInterpolation<number>
    ) => {
        return (
            <View style={styles.leftActionsContainer}>
                <TouchableOpacity
                    style={[styles.leftAction, { backgroundColor: Theme.colors.status.interviewing.text }]}
                    onPress={() => {
                        handleInterviewShortcut();
                        swipeableRef.current?.close();
                    }}
                >
                    <Feather name="users" size={24} color={Theme.colors.white} />
                    <Text style={styles.actionText}>Mülakat</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.leftAction, { backgroundColor: Theme.colors.status.offer.text }]}
                    onPress={() => {
                        handleOfferShortcut();
                        swipeableRef.current?.close();
                    }}
                >
                    <Feather name="award" size={24} color={Theme.colors.white} />
                    <Text style={styles.actionText}>Teklif</Text>
                </TouchableOpacity>
            </View>
        );
    };

    const renderRightActions = (
        progress: Animated.AnimatedInterpolation<number>,
        dragX: Animated.AnimatedInterpolation<number>
    ) => {
        const trans = dragX.interpolate({
            inputRange: [-101, -100, -50, 0],
            outputRange: [-1, 0, 0, 20],
        });

        return (
            <TouchableOpacity
                style={styles.rightAction}
                onPress={() => {
                    handleDelete();
                    swipeableRef.current?.close();
                }}
            >
                <Animated.View style={[styles.actionIcon, { transform: [{ translateX: trans }] }]}>
                    <Feather name="trash-2" size={24} color={Theme.colors.white} />
                    <Text style={styles.actionText}>Sil</Text>
                </Animated.View>
            </TouchableOpacity>
        );
    };

    const handleInterviewShortcut = async () => {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        await updateStatus(application.id, 'interviewing');
    };

    const handleOfferShortcut = async () => {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        await updateStatus(application.id, 'offer');
    };

    const handleDelete = async () => {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
        await deleteApplication(application.id);
    };

    return (
        <Swipeable
            ref={swipeableRef}
            renderLeftActions={renderLeftActions}
            renderRightActions={renderRightActions}
            friction={2}
            leftThreshold={40}
            rightThreshold={40}
            onSwipeableOpen={(direction) => {
                if (direction === 'right') {
                    handleDelete();
                }
                // We don't auto-trigger left to allow selecting between Interview/Offer
            }}
        >
            <JobCard application={application} onPress={onPress} />
        </Swipeable>
    );
};

const styles = StyleSheet.create({
    leftActionsContainer: {
        flexDirection: 'row',
        marginBottom: Theme.spacing.md,
    },
    leftAction: {
        width: 80,
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: Theme.radius.lg,
        marginRight: 1, // subtle split
    },
    rightAction: {
        flex: 1,
        backgroundColor: Theme.colors.actions.danger,
        justifyContent: 'center',
        alignItems: 'flex-end',
        paddingRight: 20,
        borderRadius: Theme.radius.lg,
        marginBottom: Theme.spacing.md,
    },
    actionIcon: {
        alignItems: 'center',
        justifyContent: 'center',
        width: 80,
    },
    actionText: {
        color: Theme.colors.white,
        fontSize: 12,
        fontWeight: 'bold',
        marginTop: 4,
    }
});
