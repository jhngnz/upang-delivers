import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { COLORS, RADIUS } from '@/constants/theme';
import { ErrandItem } from '../types';

interface ErrandCardProps {
  errand: ErrandItem;
  onViewDetails?: (id: string) => void;
  onAcceptGig?: (id: string) => void;
}

export function ErrandCard({
  errand,
  onViewDetails,
  onAcceptGig,
}: ErrandCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={styles.userRow}>
          <Image
            source={require('@assets/images/avatar-client.png')}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.userName}>{errand.requesterName}</Text>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={11} color="#F59E0B" />
              <Text style={styles.ratingText}>
                {errand.requesterRating.toFixed(1)}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.rewardBox}>
          <Text style={styles.rewardLabel}>REWARD</Text>
          <Text style={styles.rewardValue}>₱{errand.reward}</Text>
        </View>
      </View>

      <Text style={styles.title}>{errand.title}</Text>

      <View style={styles.metaList}>
        <View style={styles.metaRow}>
          <Ionicons
            name="location-outline"
            size={14}
            color={COLORS.textSecondary}
          />
          <Text style={styles.metaText}>Deliver to: {errand.deliverTo}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons
            name="time-outline"
            size={14}
            color={COLORS.textSecondary}
          />
          <Text style={styles.metaText}>Urgency: {errand.urgency}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Button
          label="View Details"
          variant="dark"
          onPress={() => onViewDetails?.(errand.id)}
          style={styles.actionBtn}
          textStyle={styles.actionBtnText}
        />
        <Button
          label="Accept Gig"
          variant="forest"
          onPress={() => onAcceptGig?.(errand.id)}
          style={styles.actionBtn}
          textStyle={styles.actionBtnText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderLight,
    padding: 16,
    gap: 10,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: RADIUS.full,
  },
  userName: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    marginTop: 1,
  },
  ratingText: {
    fontSize: 11,
    color: COLORS.textSecondary,
    fontWeight: '600',
  },
  rewardBox: {
    alignItems: 'flex-end',
  },
  rewardLabel: {
    fontSize: 10,
    fontWeight: '700',
    color: COLORS.textSubtle,
    letterSpacing: 0.5,
  },
  rewardValue: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.forest,
  },
  title: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
  },
  metaList: {
    gap: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    color: COLORS.textSecondary,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 11,
    borderRadius: RADIUS.md,
  },
  actionBtnText: {
    fontSize: 12,
  },
});
