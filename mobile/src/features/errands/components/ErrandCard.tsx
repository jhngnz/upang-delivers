import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, RADIUS, SHADOWS } from '@/constants/theme';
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
          <View style={styles.avatarWrap}>
            <Image
              source={require('@assets/images/avatar-client.png')}
              style={styles.avatar}
              contentFit="cover"
            />
          </View>
          <View>
            <Text style={styles.userName}>{errand.requesterName}</Text>
            <View style={styles.ratingRow}>
              <View style={styles.starGroup}>
                <Icon
                  source={require('@assets/icons/star.svg')}
                  width={11}
                  height={10}
                />
                <Text style={styles.ratingText}>
                  {errand.requesterRating.toFixed(1)}
                </Text>
              </View>
              <Text style={styles.postedAgo}>• {errand.postedAgo}</Text>
            </View>
          </View>
        </View>

        <Text style={styles.rewardValue}>₱{errand.reward}</Text>
      </View>

      <Text style={styles.title}>{errand.title}</Text>

      <View style={styles.metaList}>
        <View style={styles.metaRow}>
          <View style={styles.metaIconBox}>
            <Icon
              source={require('@assets/icons/pin-browse.svg')}
              width={11}
              height={14}
            />
          </View>
          <Text style={styles.locationText}>{errand.deliverTo}</Text>
        </View>
        <View style={styles.metaRow}>
          <View style={styles.metaIconBox}>
            <Icon
              source={require('@assets/icons/clock-browse.svg')}
              width={18}
              height={15}
            />
          </View>
          <Text style={styles.urgencyText}>{errand.urgency}</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <Button
          label="View Details"
          variant="dark"
          onPress={() => onViewDetails?.(errand.id)}
          style={styles.detailsBtn}
          textStyle={styles.actionBtnText}
        />
        <Button
          label="Accept Gig"
          variant="forest"
          onPress={() => onAcceptGig?.(errand.id)}
          style={styles.acceptBtn}
          textStyle={styles.actionBtnText}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 15.765,
    borderWidth: 0.657,
    borderColor: COLORS.borderLight,
    padding: 16.422,
    gap: 7.882,
    boxShadow: SHADOWS.cardBrowse,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
  },
  userRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7.882,
  },
  avatarWrap: {
    width: 31.529,
    height: 31.529,
    borderRadius: RADIUS.full,
    borderWidth: 1.314,
    borderColor: COLORS.white,
    overflow: 'hidden',
    boxShadow: SHADOWS.soft,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userName: {
    fontFamily: FONTS.dot42Bold,
    fontSize: 10.51,
    lineHeight: 15.765,
    color: COLORS.ink,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2.627,
  },
  starGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  ratingText: {
    fontFamily: FONTS.dot42,
    fontSize: 6.569,
    lineHeight: 9.853,
    color: COLORS.star,
  },
  postedAgo: {
    fontFamily: FONTS.dot42,
    fontSize: 6.569,
    lineHeight: 9.853,
    color: COLORS.placeholder,
  },
  rewardValue: {
    fontFamily: FONTS.wixBold,
    fontSize: 20,
    lineHeight: 21,
    color: COLORS.primary,
    textAlign: 'right',
  },
  title: {
    fontFamily: FONTS.interBold,
    fontSize: 11.824,
    lineHeight: 18.392,
    color: COLORS.ink,
    paddingTop: 7.882,
  },
  metaList: {
    gap: 5.255,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7.882,
  },
  metaIconBox: {
    width: 20,
    height: 21,
    alignItems: 'center',
    justifyContent: 'center',
  },
  locationText: {
    fontFamily: FONTS.inter,
    fontSize: 9.196,
    lineHeight: 13.137,
    color: COLORS.grey,
  },
  urgencyText: {
    fontFamily: FONTS.dot42,
    fontSize: 9.196,
    lineHeight: 13.137,
    color: COLORS.slate,
  },
  actions: {
    flexDirection: 'row',
    gap: 7.882,
    paddingTop: 7.882,
  },
  detailsBtn: {
    flex: 1,
    paddingVertical: 7.882,
    paddingHorizontal: 12,
    borderRadius: 10.51,
  },
  acceptBtn: {
    paddingVertical: 7.882,
    paddingHorizontal: 21.02,
    borderRadius: 10.51,
    boxShadow: SHADOWS.acceptGig,
  },
  actionBtnText: {
    fontFamily: FONTS.dot42,
    fontSize: 10.51,
    lineHeight: 15.765,
  },
});
