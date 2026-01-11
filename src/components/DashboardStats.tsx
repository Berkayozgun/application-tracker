import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Theme } from '../theme';
import { JobApplication } from '../types';

interface DashboardStatsProps {
    applications: JobApplication[];
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({ applications }) => {
    const total = applications.length;
    const active = applications.filter(app => app.status === 'interviewing').length;
    const offers = applications.filter(app => app.status === 'offer').length;
    const successRate = total > 0 ? (offers / total) * 100 : 0;

    const stats = [
        {
            label: 'Total Applications',
            value: total,
            icon: 'file-text' as const,
            color: Theme.colors.primary,
        },
        {
            label: 'Active Processes',
            value: active,
            icon: 'briefcase' as const,
            color: Theme.colors.status.interviewing.text,
        },
        {
            label: 'Offers',
            value: offers,
            icon: 'award' as const,
            color: Theme.colors.status.offer.text,
        },
        {
            label: 'Success Rate',
            value: `${successRate.toFixed(0)}%`,
            icon: 'percent' as const,
            color: Theme.colors.accent,
        },
    ];

    return (
        <View style={styles.container}>
            {stats.map((stat, index) => (
                <View key={index} style={styles.card}>
                    <View style={[styles.iconContainer, { backgroundColor: `${stat.color}15` }]}>
                        <Feather name={stat.icon} size={20} color={stat.color} />
                    </View>
                    <Text style={styles.value}>{stat.value}</Text>
                    <Text style={styles.label}>{stat.label}</Text>
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: Theme.spacing.lg,
    },
    card: {
        width: '48%',
        backgroundColor: Theme.colors.cardSurface,
        borderRadius: Theme.radius.lg,
        padding: Theme.spacing.md,
        marginBottom: Theme.spacing.md,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: Theme.radius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Theme.spacing.sm,
    },
    value: {
        fontSize: 24,
        fontWeight: '800',
        color: Theme.colors.text,
        marginBottom: 2,
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: Theme.colors.textMuted,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
});
