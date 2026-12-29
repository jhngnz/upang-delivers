import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Image } from 'expo-image';
import { Badge, BadgeTone } from '@/components/ui/Badge';
import { Icon } from '@/components/ui/Icon';
import { COLORS, FONTS, RADIUS, SHADOWS } from '@/constants/theme';

export interface ActiveGigCardPerson {
  name: string;
  time?: string;
  rating?: number;
}

interface ActiveGigCardProps {
  badgeLabel: string;
  badgeTone?: BadgeTone;
  title: string;
  deliverTo?: string;
  reward: number;
  rewardStruck?: boolean;
  clockLine?: string;
  plainMetaLine?: string;
  person?: ActiveGigCardPerson;
  footer?: React.ReactNode;
}

export function ActiveGigCard({
  badgeLabel,
  badgeTone = 'success',
  title,
  deliverTo,
  reward,
  rewardStruck = false,
  clockLine,
  plainMetaLine,
  person,
  footer,
}: ActiveGigCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <View style={styles.headerLeft}>
          <Badge label={badgeLabel} tone={badgeTone} />
          <Text style={styles.title}>{title}</Text>
          {deliverTo ? (
            <View style={styles.metaRow}>
              <Icon
                source={require('@assets/icons/pin.svg')}
                width={9}
                height={12}
              />
              <Text style={styles.metaText}>To: {deliverTo}</Text>
            </View>
          ) : null}
        </View>

        <Text
          style={[
            styles.reward,
            rewardStruck && styles.rewardStruck,
          ]}
        >
          ₱{reward}
        </Text>
      </View>

      {clockLine ? (
        <View style={styles.metaRow}>
          <Icon source={require('@assets/icons/clock.svg')} size={12} />
          <Text style={styles.metaText}>{clockLine}</Text>
        </View>
      ) : null}

      {plainMetaLine ? (
        <Text style={styles.plainMeta}>{plainMetaLine}</Text>
      ) : null}

      {person ? (
        <View style={styles.personFooter}>
          <View style={styles.personLeft}>
            <View style={styles.personAvatarWrap}>
              <Image
                source={require('@assets/images/avatar-runner.png')}
                style={styles.personAvatar}
                contentFit="cover"
              />
            </View>
            <Text style={styles.personText}>
              {person.time ? `${person.name} • ${person.time}` : person.name}
            </Text>
          </View>
          {typeof person.rating === 'number' ? (
            <Text style={styles.personRating}>
              {person.rating.toFixed(1)} ★
            </Text>
          ) : null}
        </View>
      ) : null}

      {footer ? <View style={styles.footerWrap}>{footer}</View> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.white,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: 17,
    gap: 12,
    boxShadow: SHADOWS.soft,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 10,
  },
  headerLeft: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: FONTS.wixSemi,
    fontSize: 16,
    lineHeight: 22,
    color: COLORS.text,
  },
  reward: {
    fontFamily: FONTS.wixBold,
    fontSize: 20,
    lineHeight: 26,
    letterSpacing: -0.15,
    color: COLORS.forest,
  },
  rewardStruck: {
    color: COLORS.textSecondary,
    textDecorationLine: 'line-through',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontFamily: FONTS.inter,
    fontSize: 12,
    lineHeight: 16,
    color: COLORS.placeholder,
  },
  plainMeta: {
    fontFamily: FONTS.radio,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: COLORS.placeholder,
  },
  personFooter: {
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    paddingTop: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  personLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  personAvatarWrap: {
    width: 24,
    height: 24,
    borderRadius: RADIUS.full,
    borderWidth: 1.2,
    borderColor: COLORS.avatarRing,
    overflow: 'hidden',
  },
  personAvatar: {
    width: '100%',
    height: '100%',
  },
  personText: {
    fontFamily: FONTS.radio,
    fontSize: 12,
    lineHeight: 16,
    letterSpacing: 0.1,
    color: COLORS.textSecondary,
  },
  personRating: {
    fontFamily: FONTS.radioSemi,
    fontSize: 12,
    lineHeight: 14,
    letterSpacing: 0.4,
    color: COLORS.forest,
  },
  footerWrap: {
    width: '100%',
  },
});
