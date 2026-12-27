import React, { useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/layout/AppHeader';
import { COLORS, RADIUS, SPACING } from '@/constants/theme';
import { ActiveGigCard } from '../components/ActiveGigCard';
import { ActiveGigItem } from '../types';

type GigTab = 'active' | 'completed' | 'payouts';

const MOCK_GIGS: ActiveGigItem[] = [
  {
    id: '101',
    title: 'Buy 2 Siomai Rice from Food Court',
    status: 'In Progress',
    deliverTo: 'PTC Building, Maclab Room',
    postedAgo: '10m ago',
    reward: 65,
  },
  {
    id: '102',
    title: 'Pick up Lab Manual at Bookstore',
    status: 'In Progress',
    deliverTo: 'CMA Building, Room 204',
    postedAgo: '18m ago',
    reward: 50,
  },
];

export function MyGigsScreen() {
  const [activeTab, setActiveTab] = useState<GigTab>('active');
  const [gigs, setGigs] = useState<ActiveGigItem[]>(MOCK_GIGS);

  const visibleGigs = gigs.filter((gig) =>
    activeTab === 'active'
      ? gig.status === 'In Progress'
      : gig.status === 'Completed'
  );

  const handleComplete = (id: string) => {
    setGigs((prev) =>
      prev.map((g) => (g.id === id ? { ...g, status: 'Completed' } : g))
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader title="My Gigs" />

      <View style={styles.tabsWrap}>
        <View style={styles.tabsContainer}>
          {(
            [
              { id: 'active', label: `Active (${gigs.filter((g) => g.status === 'In Progress').length})` },
              { id: 'completed', label: 'Completed' },
              { id: 'payouts', label: 'Payouts' },
            ] as const
          ).map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <Pressable
                key={tab.id}
                onPress={() => setActiveTab(tab.id)}
                style={[styles.tabBtn, isSelected && styles.tabBtnActive]}
              >
                <Text
                  style={[styles.tabText, isSelected && styles.tabTextActive]}
                >
                  {tab.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {activeTab === 'payouts' ? (
        <View style={styles.payoutSummary}>
          <Text style={styles.payoutLabel}>Total Earnings</Text>
          <Text style={styles.payoutValue}>₱{gigs.filter((g) => g.status === 'Completed').reduce((sum, g) => sum + g.reward, 0)}</Text>
        </View>
      ) : (
        <FlatList
          data={visibleGigs}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <ActiveGigCard gig={item} onCompleteGig={handleComplete} />
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.mintBg,
  },
  tabsWrap: {
    paddingHorizontal: SPACING.md,
    paddingTop: 12,
  },
  tabsContainer: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: COLORS.forest,
    borderRadius: RADIUS.md,
    padding: 4,
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 10,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: COLORS.white,
  },
  tabText: {
    fontSize: 12,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  tabTextActive: {
    color: COLORS.text,
  },
  listContent: {
    padding: SPACING.md,
    gap: 12,
  },
  payoutSummary: {
    margin: SPACING.md,
    padding: 20,
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    gap: 6,
  },
  payoutLabel: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  payoutValue: {
    fontSize: 28,
    fontWeight: '700',
    color: COLORS.forest,
  },
});
