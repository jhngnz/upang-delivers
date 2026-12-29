import React, { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppHeader } from '@/components/layout/AppHeader';
import { Button } from '@/components/ui/Button';
import { SegmentedTabs } from '@/components/ui/SegmentedTabs';
import { COLORS, FONTS, RADIUS } from '@/constants/theme';
import { ActiveGigCard } from '../components/ActiveGigCard';
import { ReportIssueSheet } from '../components/ReportIssueSheet';
import { MOCK_DELIVERER_GIGS } from '../mockData';
import { ActiveGigItem } from '../types';

type GigTab = 'active' | 'completed' | 'cancelled';

export function MyGigsScreen() {
  const [activeTab, setActiveTab] = useState<GigTab>('active');
  const [gigs, setGigs] = useState<ActiveGigItem[]>(MOCK_DELIVERER_GIGS);
  const [reportingGig, setReportingGig] = useState<ActiveGigItem | null>(null);

  const activeCount = useMemo(
    () => gigs.filter((g) => g.status === 'In Progress').length,
    [gigs]
  );

  const visibleGigs = useMemo(() => {
    if (activeTab === 'active') {
      return gigs.filter((g) => g.status === 'In Progress');
    }
    if (activeTab === 'completed') {
      return gigs.filter((g) => g.status === 'Completed');
    }
    return gigs.filter((g) => g.status === 'Cancelled');
  }, [gigs, activeTab]);

  const handleComplete = (id: string) => {
    setGigs((prev) =>
      prev.map((g) =>
        g.id === id
          ? {
              ...g,
              status: 'Completed',
              completedAt: 'Just now',
              counterpart: g.counterpart ?? { name: 'Steve Rogers', rating: 5.0 },
            }
          : g
      )
    );
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <AppHeader title="My Gigs" />

      <View style={styles.tabsWrap}>
        <SegmentedTabs
          activeId={activeTab}
          onChange={setActiveTab}
          items={[
            { id: 'active', label: `Active (${activeCount})` },
            { id: 'completed', label: 'Completed' },
            { id: 'cancelled', label: 'Cancelled' },
          ]}
        />
      </View>

      <FlatList
        data={visibleGigs}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          activeTab === 'completed' ? (
            <View style={styles.historyHeader}>
              <Text style={styles.historyTitle}>Recent History</Text>
              <Text style={styles.historyRange}>Last 30 days</Text>
            </View>
          ) : undefined
        }
        renderItem={({ item }) => {
          if (item.status === 'In Progress') {
            return (
              <ActiveGigCard
                badgeLabel="In Progress"
                badgeTone="success"
                title={item.title}
                deliverTo={item.deliverTo}
                reward={item.reward}
                clockLine={item.neededAt}
                footer={
                  <View style={styles.actionRow}>
                    <Button
                      label="Message Client"
                      variant="outline"
                      onPress={() => {}}
                      style={styles.actionBtn}
                      textStyle={styles.actionBtnText}
                    />
                    <Button
                      label="Complete Gig"
                      variant="forest"
                      onPress={() => handleComplete(item.id)}
                      style={styles.actionBtn}
                      textStyle={styles.actionBtnText}
                    />
                  </View>
                }
              />
            );
          }

          if (item.status === 'Completed') {
            return (
              <ActiveGigCard
                badgeLabel="Completed"
                badgeTone="success"
                title={item.title}
                deliverTo={item.deliverTo}
                reward={item.reward}
                person={
                  item.counterpart
                    ? {
                        name: item.counterpart.name,
                        time: item.completedAt,
                        rating: item.counterpart.rating,
                      }
                    : undefined
                }
              />
            );
          }

          return (
            <ActiveGigCard
              badgeLabel="Cancelled"
              badgeTone="neutral"
              title={item.title}
              reward={item.reward}
              rewardStruck
              plainMetaLine={`Cancelled by ${item.cancelledBy ?? 'Requester'} • ${item.cancelledAt ?? ''}`}
              footer={
                item.canReport ? (
                  <Pressable
                    onPress={() => setReportingGig(item)}
                    style={({ pressed }) => [
                      styles.reportBtn,
                      pressed && styles.pressed,
                    ]}
                  >
                    <Text style={styles.reportBtnText}>Report an Issue</Text>
                  </Pressable>
                ) : undefined
              }
            />
          );
        }}
      />

      <ReportIssueSheet
        visible={reportingGig !== null}
        onClose={() => setReportingGig(null)}
        variant="deliverer"
        errandSummary={
          reportingGig
            ? `${reportingGig.title} • Cancelled ${reportingGig.cancelledAt ?? ''}`
            : undefined
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.mintBg,
  },
  tabsWrap: {
    paddingHorizontal: 21,
    paddingTop: 10,
  },
  listContent: {
    paddingHorizontal: 21,
    paddingTop: 10,
    paddingBottom: 20,
    gap: 10,
  },
  historyHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  historyTitle: {
    fontFamily: FONTS.wixSemi,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  historyRange: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.4,
    color: COLORS.textSecondary,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    paddingTop: 14,
    paddingBottom: 12,
    paddingHorizontal: 10,
    borderRadius: RADIUS.md,
  },
  actionBtnText: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.25,
  },
  reportBtn: {
    height: 30,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.red,
    alignItems: 'center',
    justifyContent: 'center',
  },
  reportBtnText: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.25,
    color: COLORS.red,
  },
  pressed: {
    opacity: 0.8,
  },
});
