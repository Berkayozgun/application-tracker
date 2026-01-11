import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Theme } from '../theme';
import { JobApplication } from '../types';

interface JobCardProps {
    application: JobApplication;
    onPress: () => void;
}

export const JobCard = ({ application, onPress }: JobCardProps) => {
    const statusTheme = Theme.colors.status[application.status];

    const formattedDate = new Date(application.dateApplied).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
    });

    return (
        <TouchableOpacity
            style={styles.container}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.header}>
                <View style={styles.companyContainer}>
                    <Text style={styles.company} numberOfLines={1}>
                        {application.company}
                    </Text>
                    <Text style={styles.role} numberOfLines={1}>
                        {application.role}
                    </Text>
                </View>
                <View style={[styles.badge, { backgroundColor: statusTheme.bg }]}>
                    <Feather name={statusTheme.icon as any} size={12} color={statusTheme.text} />
                    <Text style={[styles.badgeText, { color: statusTheme.text }]}>
                        {application.status.toUpperCase()}
                    </Text>
                </View>
            </View>

            <View style={styles.footer}>
                <View style={styles.metaItem}>
                    <Feather name="calendar" size={14} color={Theme.colors.textDimmed} />
                    <Text style={styles.metaText}>{formattedDate}</Text>
                </View>

                {application.link && (
                    <View style={[styles.metaItem, styles.linkItem]}>
                        <Feather name="link" size={14} color={Theme.colors.accent} />
                        <Text style={[styles.metaText, { color: Theme.colors.accent }]}>İlan Linki</Text>
                    </View>
                )}
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.radius.lg,
        padding: Theme.spacing.md,
        marginBottom: Theme.spacing.md,
        // Shadow for iOS
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        // Elevation for Android
        elevation: 4,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Theme.spacing.md,
    },
    companyContainer: {
        flex: 1,
        marginRight: Theme.spacing.sm,
    },
    company: {
        fontSize: 18,
        fontWeight: '700',
        color: Theme.colors.text,
        letterSpacing: 0.5,
    },
    role: {
        fontSize: 15,
        color: Theme.colors.textMuted,
        marginTop: 4,
    },
    badge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 10,
        paddingVertical: 6,
        borderRadius: Theme.radius.full,
        gap: 6,
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '800',
        letterSpacing: 1,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: Theme.spacing.sm,
        borderTopWidth: 1,
        borderTopColor: Theme.colors.border,
        gap: 16,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    metaText: {
        fontSize: 13,
        color: Theme.colors.textDimmed,
    },
    linkItem: {
        marginLeft: 'auto',
    }
});
