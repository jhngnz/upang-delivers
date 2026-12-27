import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { COLORS, RADIUS } from '@/constants/theme';
import { ActiveGigItem } from '../types';

interface ActiveGigCardProps {
  gig: ActiveGigItem;
  onMessageClient?: (id: string) => void;
  onCompleteGig?: (id: string) => void;
}

export function ActiveGigCard({
  gig,
  onMessageClient,
  onCompleteGig,
}: ActiveGigCardProps) {
  return (
    <View style={styles.card}>
      <Badge label={gig.status} />

      <Text style={styles.title}>{gig.title}</Text>

      <View style={styles.metaList}>
        <View style={styles.metaRow}>
          <Ionicons
            name="location-outline"
            size={14}
            color={COLORS.placeholder}
          />
          <Text style={styles.metaText}>To: {gig.deliverTo}</Text>
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="time-outline" size={14} color={COLORS.placeholder} />
          <Text style={styles.metaText}>Posted {gig.postedAgo}</Text>
        </View>
      </View>

      {gig.status === 'In Progress' && (
        <View style={styles.actions}>
          <Button
            label="Message Client"
            variant="outline"
            onPress={() => onMessageClient?.(gig.id)}
            style={styles.actionBtn}
            textStyle={styles.actionBtnText}
          />
          <Button
            label="Complete Gig"
            variant="forest"
            onPress={() => onCompleteGig?.(gig.id)}
            style={styles.actionBtn}
            textStyle={styles.actionBtnText}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 16,
    gap: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: COLORS.text,
    lineHeight: 22,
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
    color: COLORS.placeholder,
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
  },
  actionBtnText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
