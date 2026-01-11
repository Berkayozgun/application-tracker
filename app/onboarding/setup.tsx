import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { useApplications } from '../../src/context/ApplicationContext';
import { Theme } from '../../src/theme';

export default function SetupScreen() {
    const [name, setName] = useState('');
    const { updateUser, completeOnboarding } = useApplications();
    const router = useRouter();

    const handleComplete = async () => {
        if (!name.trim()) {
            Alert.alert('Hata', 'Lütfen size nasıl hitap etmemizi istediğinizi belirtin.');
            return;
        }

        await updateUser(name.trim());
        await completeOnboarding();
        router.replace('/');
    };

    return (
        <SafeAreaView style={styles.container}>
            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={styles.keyboardView}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
                        <Feather name="chevron-left" size={28} color={Theme.colors.text} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <Text style={styles.title}>Tanışalım mı?</Text>
                    <Text style={styles.subtitle}>Size nasıl hitap edelim?</Text>

                    <View style={styles.inputContainer}>
                        <Feather name="user" size={20} color={Theme.colors.textMuted} style={styles.inputIcon} />
                        <TextInput
                            style={styles.input}
                            placeholder="Adınız veya Rumuzunuz"
                            placeholderTextColor={Theme.colors.textDimmed}
                            value={name}
                            onChangeText={setName}
                            autoFocus
                        />
                    </View>
                </View>

                <View style={styles.footer}>
                    <TouchableOpacity
                        style={[styles.button, !name.trim() && styles.buttonDisabled]}
                        onPress={handleComplete}
                        disabled={!name.trim()}
                    >
                        <Text style={styles.buttonText}>Tamamla</Text>
                    </TouchableOpacity>
                </View>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    header: {
        padding: Theme.spacing.lg,
    },
    backButton: {
        width: 44,
        height: 44,
        alignItems: 'center',
        justifyContent: 'center',
    },
    content: {
        flex: 1,
        paddingHorizontal: Theme.spacing.xl,
        paddingTop: Theme.spacing.xxl,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: Theme.colors.text,
        marginBottom: Theme.spacing.xs,
    },
    subtitle: {
        fontSize: 18,
        color: Theme.colors.textMuted,
        marginBottom: Theme.spacing.xxl,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.radius.lg,
        paddingHorizontal: Theme.spacing.md,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    inputIcon: {
        marginRight: Theme.spacing.sm,
    },
    input: {
        flex: 1,
        height: 60,
        color: Theme.colors.text,
        fontSize: 18,
    },
    footer: {
        padding: Theme.spacing.xl,
    },
    button: {
        backgroundColor: Theme.colors.primary,
        padding: Theme.spacing.lg,
        borderRadius: Theme.radius.xl,
        alignItems: 'center',
        justifyContent: 'center',
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: Theme.colors.white,
        fontSize: 18,
        fontWeight: '700',
    },
});
