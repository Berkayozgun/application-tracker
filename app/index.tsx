import { Feather } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import Animated, { FadeInUp, Layout } from 'react-native-reanimated';
import { DashboardStats } from '../src/components/DashboardStats';
import { SwipeableJobCard } from '../src/components/SwipeableJobCard';
import { useApplications } from '../src/context/ApplicationContext';
import { Theme } from '../src/theme';
import { ApplicationStatus } from '../src/types';

const STATUS_FILTERS: (ApplicationStatus | 'all')[] = ['all', 'applied', 'interviewing', 'offer', 'rejected'];

export default function HomeScreen() {
    const { applications, loading, userName } = useApplications();
    const router = useRouter();
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState<ApplicationStatus | 'all'>('all');

    const filteredApplications = useMemo(() => {
        return applications.filter((app) => {
            const matchesSearch = app.company.toLowerCase().includes(search.toLowerCase()) ||
                app.role.toLowerCase().includes(search.toLowerCase());
            const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
            return matchesSearch && matchesStatus;
        }).sort((a, b) => new Date(b.dateApplied).getTime() - new Date(a.dateApplied).getTime());
    }, [applications, search, statusFilter]);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={Theme.colors.primary} />
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Merhaba,</Text>
                    <Text style={styles.userName}>{userName || 'Geliştirici'}</Text>
                </View>
                <TouchableOpacity style={styles.profileButton}>
                    <Feather name="settings" size={24} color={Theme.colors.textMuted} />
                </TouchableOpacity>
            </View>

            <FlatList
                data={filteredApplications}
                renderItem={({ item, index }) => (
                    <Animated.View
                        entering={FadeInUp.delay(index * 50)}
                        layout={Layout.springify()}
                    >
                        <SwipeableJobCard
                            application={item}
                            onPress={() => router.push(`/application/${item.id}`)}
                        />
                    </Animated.View>
                )}
                keyExtractor={(item) => item.id}
                contentContainerStyle={styles.list}
                ListHeaderComponent={
                    <View>
                        <DashboardStats applications={applications} />

                        <View style={styles.searchContainer}>
                            <Feather name="search" size={20} color={Theme.colors.textDimmed} style={styles.searchIcon} />
                            <TextInput
                                style={styles.searchInput}
                                placeholder="Şirket veya pozisyon ara..."
                                placeholderTextColor={Theme.colors.textDimmed}
                                value={search}
                                onChangeText={setSearch}
                            />
                        </View>

                        <ScrollView
                            horizontal
                            showsHorizontalScrollIndicator={false}
                            style={styles.filterScroll}
                            contentContainerStyle={styles.filterContainer}
                        >
                            {STATUS_FILTERS.map((filter) => (
                                <TouchableOpacity
                                    key={filter}
                                    style={[
                                        styles.filterChip,
                                        statusFilter === filter && styles.filterChipActive
                                    ]}
                                    onPress={() => setStatusFilter(filter)}
                                >
                                    <Text style={[
                                        styles.filterText,
                                        statusFilter === filter && styles.filterTextActive
                                    ]}>
                                        {filter.charAt(0).toUpperCase() + filter.slice(1)}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </ScrollView>

                        <Text style={styles.listTitle}>
                            {statusFilter === 'all' ? 'Tüm Başvurular' : `${statusFilter} Başvurular`} ({filteredApplications.length})
                        </Text>
                    </View>
                }
                ListEmptyComponent={
                    <Animated.View entering={FadeInUp} style={styles.emptyContainer}>
                        <View style={styles.emptyIconContainer}>
                            <Feather name="search" size={48} color={Theme.colors.surface} />
                        </View>
                        <Text style={styles.emptyTitle}>Eşleşme bulunamadı</Text>
                        <Text style={styles.emptySubtitle}>
                            Arama kriterlerini değiştirerek tekrar deneyebilirsin.
                        </Text>
                    </Animated.View>
                }
            />

            <Link href="/add" asChild>
                <TouchableOpacity style={styles.fab}>
                    <Feather name="plus" size={28} color={Theme.colors.white} />
                </TouchableOpacity>
            </Link>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Theme.spacing.lg,
        paddingTop: Theme.spacing.md,
        marginBottom: Theme.spacing.lg,
    },
    greeting: {
        fontSize: 16,
        color: Theme.colors.textMuted,
    },
    userName: {
        fontSize: 24,
        fontWeight: '800',
        color: Theme.colors.text,
    },
    profileButton: {
        width: 44,
        height: 44,
        borderRadius: Theme.radius.md,
        backgroundColor: Theme.colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    list: {
        paddingHorizontal: Theme.spacing.lg,
        paddingBottom: 100,
    },
    listTitle: {
        fontSize: 14,
        fontWeight: '700',
        color: Theme.colors.textDimmed,
        textTransform: 'uppercase',
        letterSpacing: 1,
        marginBottom: Theme.spacing.md,
        marginTop: Theme.spacing.sm,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Theme.colors.card,
        borderRadius: Theme.radius.md,
        paddingHorizontal: Theme.spacing.md,
        height: 50,
        borderWidth: 1,
        borderColor: Theme.colors.border,
        marginBottom: Theme.spacing.md,
    },
    searchIcon: {
        marginRight: Theme.spacing.sm,
    },
    searchInput: {
        flex: 1,
        color: Theme.colors.text,
        fontSize: 16,
    },
    filterScroll: {
        marginBottom: Theme.spacing.lg,
        marginHorizontal: -Theme.spacing.lg,
    },
    filterContainer: {
        paddingHorizontal: Theme.spacing.lg,
    },
    filterChip: {
        paddingHorizontal: Theme.spacing.lg,
        paddingVertical: Theme.spacing.sm,
        borderRadius: Theme.radius.full,
        backgroundColor: Theme.colors.card,
        marginRight: Theme.spacing.sm,
        borderWidth: 1,
        borderColor: Theme.colors.border,
    },
    filterChipActive: {
        backgroundColor: Theme.colors.primary,
        borderColor: Theme.colors.primary,
    },
    filterText: {
        color: Theme.colors.textMuted,
        fontWeight: '600',
        fontSize: 14,
    },
    filterTextActive: {
        color: Theme.colors.white,
    },
    fab: {
        position: 'absolute',
        bottom: 30,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: Theme.radius.xl,
        backgroundColor: Theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: Theme.colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: Theme.colors.background,
    },
    emptyContainer: {
        marginTop: 40,
        alignItems: 'center',
        paddingHorizontal: Theme.spacing.xxl,
    },
    emptyIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Theme.colors.card,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: Theme.spacing.lg,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: Theme.colors.text,
        marginBottom: Theme.spacing.sm,
    },
    emptySubtitle: {
        fontSize: 15,
        color: Theme.colors.textMuted,
        textAlign: 'center',
        lineHeight: 22,
    },
});
