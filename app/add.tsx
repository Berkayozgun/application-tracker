import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { useApplications } from '../src/context/ApplicationContext';
import { Theme } from '../src/theme';
import { ApplicationStatus } from '../src/types';

const STATUS_OPTIONS: { label: string; value: ApplicationStatus }[] = [
    { label: 'Başvuruldu', value: 'applied' },
    { label: 'Mülakat', value: 'interviewing' },
    { label: 'Teklif', value: 'offer' },
    { label: 'Reddedildi', value: 'rejected' },
];

export default function AddScreen() {
    const router = useRouter();
    const { addApplication } = useApplications();

    const [company, setCompany] = useState('');
    const [role, setRole] = useState('');
    const [status, setStatus] = useState<ApplicationStatus>('applied');
    const [link, setLink] = useState('');
    const [notes, setNotes] = useState('');

    const handleSave = async () => {
        if (!company.trim() || !role.trim()) {
            Alert.alert('Eksik Bilgi', 'Lütfen şirket ve rol alanlarını doldurun.');
            return;
        }

        await addApplication({
            company: company.trim(),
            role: role.trim(),
            status,
            link: link.trim() || undefined,
            notes: notes.trim() || undefined,
        });

        router.back();
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.container}
        >
            <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.section}>
                    <Text style={styles.label}>ŞİRKET BİLGİSİ</Text>
                    <View style={styles.inputContainer}>
                        <Feather name="briefcase" size={20} color={Theme.colors.textDimmed} />
                        <TextInput
                            style={styles.input}
                            placeholder="Örn: Google"
                            placeholderTextColor={Theme.colors.textDimmed}
                            value={company}
                            onChangeText={setCompany}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>POZİSYON / ROL</Text>
                    <View style={styles.inputContainer}>
                        <Feather name="user" size={20} color={Theme.colors.textDimmed} />
                        <TextInput
                            style={styles.input}
                            placeholder="Örn: Senior Frontend Developer"
                            placeholderTextColor={Theme.colors.textDimmed}
                            value={role}
                            onChangeText={setRole}
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>İLAN LİNKİ (OPSİYONEL)</Text>
                    <View style={styles.inputContainer}>
                        <Feather name="link" size={20} color={Theme.colors.textDimmed} />
                        <TextInput
                            style={styles.input}
                            placeholder="https://..."
                            placeholderTextColor={Theme.colors.textDimmed}
                            value={link}
                            onChangeText={setLink}
                            keyboardType="url"
                            autoCapitalize="none"
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.label}>BAŞVURU DURUMU</Text>
                    <View style={styles.statusGrid}>
                        {STATUS_OPTIONS.map((opt) => {
                            const optTheme = Theme.colors.status[opt.value];
                            const isSelected = status === opt.value;
                            return (
                                <TouchableOpacity
                                    key={opt.value}
                                    style={[
                                        styles.statusItem,
                                        isSelected && { backgroundColor: optTheme.bg, borderColor: optTheme.text }
                                    ]}
                                    onPress={() => setStatus(opt.value)}
                                >
                                    <Feather
                                        name={optTheme.icon as any}
                                        size={16}
                                        color={isSelected ? optTheme.text : Theme.colors.textDimmed}
                                    />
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

                <View style={styles.section}>
                    <Text style={styles.label}>ÖZEL NOTLAR</Text>
                    <TextInput
                        style={[styles.input, styles.textArea]}
                        placeholder="Mülakat süreci, beklenen maaş vb. notlar..."
                        placeholderTextColor={Theme.colors.textDimmed}
                        value={notes}
                        onChangeText={setNotes}
                        multiline
                        numberOfLines={4}
                    />
                </View>

                <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                    <Text style={styles.saveButtonText}>Başvuruyu Kaydet</Text>
                    <Feather name="check" size={20} color={Theme.colors.white} />
                </TouchableOpacity>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.card,
    },
    content: {
        padding: Theme.spacing.lg,
        paddingBottom: 40,
    },
    section: {
        marginBottom: Theme.spacing.lg,
    },
    label: {
        fontSize: 12,
        fontWeight: '800',
        color: Theme.colors.textDimmed,
        marginBottom: Theme.spacing.sm,
        letterSpacing: 1.5,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Theme.colors.background,
        borderRadius: Theme.radius.md,
        paddingHorizontal: Theme.spacing.md,
        height: 56,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    input: {
        flex: 1,
        marginLeft: Theme.spacing.sm,
        fontSize: 16,
        color: Theme.colors.text,
    },
    textArea: {
        backgroundColor: Theme.colors.background,
        borderRadius: Theme.radius.md,
        padding: Theme.spacing.md,
        height: 120,
        textAlignVertical: 'top',
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    statusGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 10,
    },
    statusItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Theme.colors.background,
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: Theme.radius.full,
        borderWidth: 1,
        borderColor: Theme.colors.border,
        gap: 8,
    },
    statusText: {
        fontSize: 14,
        color: Theme.colors.textMuted,
    },
    saveButton: {
        backgroundColor: Theme.colors.primary,
        flexDirection: 'row',
        borderRadius: Theme.radius.lg,
        padding: Theme.spacing.lg,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Theme.spacing.md,
        gap: 10,
        elevation: 4,
        shadowColor: Theme.colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    saveButtonText: {
        color: Theme.colors.white,
        fontSize: 18,
        fontWeight: '700',
    },
});
