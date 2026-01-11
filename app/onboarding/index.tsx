import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Theme } from '../../src/theme';

export default function WelcomeScreen() {
    const router = useRouter();

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Feather name="briefcase" size={80} color={Theme.colors.primary} />
                </View>

                <Text style={styles.title}>Kariyer Yolculuğunuzu Yönetin</Text>
                <Text style={styles.subtitle}>
                    Tüm başvurularınızı tek bir yerden profesyonelce takip edin. Süreçlerinizi optimize edin.
                </Text>
            </View>

            <View style={styles.footer}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => router.push('/onboarding/setup')}
                >
                    <Text style={styles.buttonText}>Başla</Text>
                    <Feather name="arrow-right" size={20} color={Theme.colors.white} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    content: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: Theme.spacing.xl,
    },
    iconContainer: {
        width: 160,
        height: 160,
        borderRadius: 80,
        backgroundColor: 'rgba(67, 97, 238, 0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Theme.spacing.xxl,
    },
    title: {
        fontSize: 32,
        fontWeight: '800',
        color: Theme.colors.text,
        textAlign: 'center',
        marginBottom: Theme.spacing.md,
    },
    subtitle: {
        fontSize: 16,
        color: Theme.colors.textMuted,
        textAlign: 'center',
        lineHeight: 24,
    },
    footer: {
        padding: Theme.spacing.xl,
    },
    button: {
        backgroundColor: Theme.colors.primary,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: Theme.spacing.lg,
        borderRadius: Theme.radius.xl,
        gap: 12,
    },
    buttonText: {
        color: Theme.colors.white,
        fontSize: 18,
        fontWeight: '700',
    },
});
