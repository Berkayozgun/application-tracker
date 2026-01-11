import { Feather } from '@expo/vector-icons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import {
    Alert,
    Linking,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { useApplications } from '../../src/context/ApplicationContext';
import { Theme } from '../../src/theme';
import { ApplicationStatus } from '../../src/types';

const STATUS_OPTIONS: { label: string; value: ApplicationStatus }[] = [
    { label: 'Başvuruldu', value: 'applied' },
    { label: 'Mülakat', value: 'interviewing' },
    { label: 'Teklif', value: 'offer' },
    { label: 'Reddedildi', value: 'rejected' },
];

export default function DetailScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { applications, updateStatus, deleteApplication } = useApplications();

    const application = applications.find((app) => app.id === id);

    if (!application) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Başvuru bulunamadı.</Text>
            </View>
        );
    }

    const handleDelete = () => {
        Alert.alert(
            'Başvuruyu Sil',
            'Bu başvuruyu kalıcı olarak silmek istediğinizden emin misiniz?',
            [
                { text: 'Vazgeç', style: 'cancel' },
                {
                    text: 'Evet, Sil',
                    style: 'destructive',
                    onPress: async () => {
                        await deleteApplication(id);
                        router.back();
                    },
                },
            ]
        );
    };

    const statusTheme = Theme.colors.status[application.status];
    const formattedDate = new Date(application.dateApplied).toLocaleDateString('tr-TR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });

    return (
        <SafeAreaView style={styles.container}>
            <Stack.Screen options={{ title: application.company }} />

            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.header}>
                    <View style={[styles.mainIcon, { backgroundColor: statusTheme.bg }]}>
                        <Feather name={statusTheme.icon as any} size={40} color={statusTheme.text} />
                    </View>
                    <Text style={styles.company}>{application.company}</Text>
                    <Text style={styles.role}>{application.role}</Text>
                </View>

                <View style={styles.card}>
                    <View style={styles.infoRow}>
                        <View style={styles.infoIcon}>
                            <Feather name="calendar" size={18} color={Theme.colors.textMuted} />
                        </View>
                        <View>
                            <Text style={styles.infoLabel}>Başvuru Tarihi</Text>
                            <Text style={styles.infoValue}>{formattedDate}</Text>
                        </View>
                    </View>

                    {application.link && (
                        <TouchableOpacity
                            style={[styles.infoRow, styles.linkRow]}
                            onPress={() => Linking.openURL(application.link!)}
                        >
                            <View style={[styles.infoIcon, { backgroundColor: 'rgba(72, 149, 239, 0.1)' }]}>
                                <Feather name="external-link" size={18} color={Theme.colors.accent} />
                            </View>
                            <View style={{ flex: 1 }}>
                                <Text style={styles.infoLabel}>İlan Bağlantısı</Text>
                                <Text style={[styles.infoValue, { color: Theme.colors.accent }]} numberOfLines={1}>
                                    {application.link}
                                </Text>
                            </View>
                            <Feather name="chevron-right" size={20} color={Theme.colors.textDimmed} />
                        </TouchableOpacity>
                    )}
                </View>

                {application.notes && (
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>Notlar</Text>
                        <Text style={styles.notesText}>{application.notes}</Text>
                    </View>
                )}

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Durumu Güncelle</Text>
                    <View style={styles.statusGrid}>
                        {STATUS_OPTIONS.map((opt) => {
                            const optTheme = Theme.colors.status[opt.value];
                            const isSelected = application.status === opt.value;
                            return (
                                <TouchableOpacity
                                    key={opt.value}
                                    style={[
                                        styles.statusItem,
                                        isSelected && { backgroundColor: optTheme.bg, borderColor: optTheme.text }
                                    ]}
                                    onPress={() => updateStatus(id, opt.value)}
                                >
                                    <Text style={[
                                        styles.statusText,
                                        isSelected && { color: optTheme.text, fontWeight: '700' }
                                    ]}>
                                        {opt.label}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
                    <Feather name="trash-2" size={20} color={Theme.colors.actions.danger} />
                    <Text style={styles.deleteButtonText}>Başvuruyu Sil</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    content: {
        padding: Theme.spacing.lg,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Theme.colors.background,
    },
    errorText: {
        fontSize: 16,
        color: Theme.colors.actions.danger,
    },
    header: {
        alignItems: 'center',
        marginBottom: Theme.spacing.xl,
        marginTop: Theme.spacing.md,
    },
    mainIcon: {
        width: 80,
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Theme.spacing.md,
    },
    company: {
        fontSize: 28,
        fontWeight: '800',
        color: Theme.colors.text,
        textAlign: 'center',
    },
    role: {
        fontSize: 18,
        color: Theme.colors.textMuted,
        marginTop: 4,
        textAlign: 'center',
    },
    card: {
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.radius.lg,
        padding: Theme.spacing.lg,
        marginBottom: Theme.spacing.lg,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 16,
    },
    linkRow: {
        marginTop: Theme.spacing.lg,
        paddingTop: Theme.spacing.lg,
        borderTopWidth: 1,
        borderTopColor: Theme.colors.border,
    },
    infoIcon: {
        width: 40,
        height: 40,
        borderRadius: 10,
        backgroundColor: Theme.colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
    },
    infoLabel: {
        fontSize: 12,
        fontWeight: '700',
        color: Theme.colors.textDimmed,
        textTransform: 'uppercase',
    },
    infoValue: {
        fontSize: 16,
        color: Theme.colors.text,
        marginTop: 2,
    },
    section: {
        marginBottom: Theme.spacing.xl,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: Theme.colors.text,
        marginBottom: Theme.spacing.md,
    },
    notesText: {
        fontSize: 16,
        lineHeight: 24,
        color: Theme.colors.textMuted,
    },
    statusGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    statusItem: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: Theme.radius.full,
        backgroundColor: Theme.colors.card,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    statusText: {
        fontSize: 14,
        color: Theme.colors.textMuted,
    },
    deleteButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Theme.spacing.lg,
        gap: 8,
        marginBottom: 40,
    },
    deleteButtonText: {
        color: Theme.colors.actions.danger,
        fontSize: 16,
        fontWeight: '700',
    },
});
